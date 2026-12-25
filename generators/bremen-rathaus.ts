/**
 * Bremer Rathaus, Bremen (53.07612, 8.80803; OSM relation 2190791, Q19479).
 *
 * One connected building in two parts. The old town hall (1405-1410) is a
 * brick Gothic hall on the market; its front was recast in 1608-1612 in
 * the Weser Renaissance. The New Town Hall (Gabriel von Seidl, 1909-1913) stands
 * round a courtyard behind it and is joined to it by a short link.
 *
 * Frame: metres, x along the market front (towards the Domshof), y into the
 * building, z up; the anchor lies between the parts and is not the exact
 * centroid. Bearing 42.65: the front (-y) looks south-west. z = 0 is the
 * lowest drawn ground under the plan (9.7 m above sea level), at the market.
 *
 * Measured
 *   Plan: OSM outline and parts (c) OpenStreetMap contributors, ODbL.
 *   Eaves, ridges, gable and lantern heights: LoD2 building model, and roof
 *     layout and colours: DOP20 orthophoto 2023, both Landesamt
 *     GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   Market front: a camera fitted to the photo "Rathaus Bremen-msu-2021-8714-3"
 *     from the column spacing (residuals up to 5 px). The front is taken as
 *     symmetric about x = -9.15, as the measurements show.
 *   Other fronts: scaled from photos by the OSM widths and LoD2 eaves.
 * Published: dates and architects only, from
 *   https://de.wikipedia.org/wiki/Bremer_Rathaus (CC BY-SA 4.0).
 * Estimated: relief depths, figures' sizes, everything over the lantern's
 *   dome (32.4 m in LoD2; the gilt figure to 35.3 m), the vanes, courtyard
 *   windows, the lean-to's north windows, the heralds.
 * Simplified: statues are plain robed figures; the frieze reliefs, pierced
 *   parapet strapwork and spandrel figures are a regular pattern with the
 *   right rhythm, not copies; the gilding, wall inscriptions and stained
 *   glass are left out (six materials; no lettering).
 * Low model: solid parapets, one cone per finial, flat windows. Balusters,
 *   mullions, tracery, vault ribs, gable columns, small roof vents and the
 *   two mounted heralds at the east portal are in the detail model only.
 * Doubts: the courtyard is seen only from above. OSM way 374894063 draws a
 *   second onion dome at (-5.7, 2.2); the aerial shows one dome, so it is
 *   replaced and not modelled.
 *
 * The old roof is brown: photos from 2021 on show new, unweathered copper,
 * older ones a green roof. Its cresting is still green.
 *
 * Night: "Rathaus Bremen - Nacht (2026-07-03)" and "Rathaus
 * Bremen-2026-09-msu-7810" show the front's upper floor, gables and
 * parapets floodlit and the arcade lit from inside.
 *
 * Photos
 *   Rathaus Bremen-msu-2021-8714-3.jpg: Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Bremen-msu-2021-8714-3.jpg
 *   Rathaus Bremen-2026-09-msu-7810.jpg: Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Bremen-2026-09-msu-7810.jpg
 *   Bremer Rathaus 2021.jpg: Olga Ernst, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_2021.jpg
 *   Bremer Rathaus 2026-02-01 01.jpg: Leonhard Lenz, CC0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_2026-02-01_01.jpg
 *   Rathausfassade Güldenkammer.jpg: Godewind, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Rathausfassade_G%C3%BCldenkammer.jpg
 *   Bremen rathaus arkaden.jpg: Wickler, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_rathaus_arkaden.jpg
 *   Rathaus Bremen - Nacht (2026-07-03).jpg: Sneeuwvlakte, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Bremen_-_Nacht_(2026-07-03).jpg
 *   Bremer Rathaus 2026-02-01 02.jpg: Leonhard Lenz, CC0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_2026-02-01_02.jpg
 *   Bremen, die Westseite des Rathauses.JPG: Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen,_die_Westseite_des_Rathauses.JPG
 *   Bremen Rathaus Portal Seite.jpg: VIEX - Ernest Niedermann, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Rathaus_Portal_Seite.jpg
 *   Bremer Rathaus 2026-02-01 08.jpg: Leonhard Lenz, CC0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_2026-02-01_08.jpg
 *   Bremer Rathaus von der Seite.jpg: Yannik Gärtner, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_von_der_Seite.jpg
 *   Bremen-1590-Rathaus-West-2008-gje.jpg: Gerd Eichmann, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen-1590-Rathaus-West-2008-gje.jpg
 *   Bremer Rathaus mit neuem Dach.jpg: JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_mit_neuem_Dach.jpg
 *   Bremen-Mitte, the northwest side of the town hall.JPG: Dguendel, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremen-Mitte,_the_northwest_side_of_the_town_hall.JPG
 *   Bremer Rathaus Nordwestfassaden.jpg: Ulamm, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_Nordwestfassaden.jpg
 *   Bremen Neues Rathaus v S 20170305rb.jpg: Ulamm, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Neues_Rathaus_v_S_20170305rb.jpg
 *   Bremen Neues Rathaus SW.JPG: Ulamm, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Neues_Rathaus_SW.JPG
 *   Bremen-1460-Rathaus alt und neu-2008-gje.jpg: Gerd Eichmann, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen-1460-Rathaus_alt_und_neu-2008-gje.jpg
 *   Grasmarkt Altes + Neues Rathaus71.jpg: Ulamm, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Grasmarkt_Altes_%2B_Neues_Rathaus71.jpg
 *   Bremer Rathaus 2026-02-01 15.jpg: Leonhard Lenz, CC0
 *     https://commons.wikimedia.org/wiki/File:Bremer_Rathaus_2026-02-01_15.jpg
 *   Neues Rathaus - Domshof Fassade (01).jpg: Godewind, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Neues_Rathaus_-_Domshof_Fassade_(01).jpg
 *   Bremen Neues Rathaus von O751.jpg: Ulamm, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Neues_Rathaus_von_O751.jpg
 *   Domstufen, Neues & Altes Rathaus.JPG: Ulamm, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Domstufen,_Neues_%26_Altes_Rathaus.JPG
 *   Bremen Neues Rathaus Nordostseite von N755.jpg: Ulamm, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Neues_Rathaus_Nordostseite_von_N755.jpg
 *   Neues Rathaus - Nordseite jh.jpg: Godewind, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Neues_Rathaus_-_Nordseite_jh.jpg
 *   Neues Rathaus - Senatserker Nordseite jh.jpg: Godewind, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Neues_Rathaus_-_Senatserker_Nordseite_jh.jpg
 *   Neues Rathaus - Landesbank LfD0066,T003.jpg: Godewind, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Neues_Rathaus_-_Landesbank_LfD0066,T003.jpg
 *   Bremen Rathaus Markt Bürgerschaft Uns.Lb.Frauen 2025b.png: Ulamm, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bremen_Rathaus_Markt_B%C3%BCrgerschaft_Uns.Lb.Frauen_2025b.png
 *
 * Looked at only, not used as evidence:
 *   13-04-20-bremen-by-RalfR-028.jpg: Ralf Roletschek, Free Art License
 *     https://commons.wikimedia.org/wiki/File:13-04-20-bremen-by-RalfR-028.jpg
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Triangulation ========================================================
// Ear clipping; holes are joined by bridges tested against the ring as it
// grows, so many holes never leave a gap. Fails loudly.
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const ringArea = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h: XY[]) => orient(h, false)).sort((a: XY[], b: XY[]) => Math.max(...b.map((p: XY) => p[0])) - Math.max(...a.map((p: XY) => p[0])))
  hs.forEach((h: XY[], hi: number) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
      const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
      if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best as [number, number, number]
    ring = [...ring.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i), h[i], ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_: XY, i: number) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      const k = idx.findIndex((_: number, k2: number) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error('triangulate: stuck')
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i: number) => ring[i]))
  return tris
}

// ===== Primitives ===========================================================
/** A convex polygon, wound to face `out`. */
function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a: V3, i: number) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-6) part.tri(a, b, c)
  }
}
/** A wall frame from a to b: s along it, d out of it (right of travel), h up. */
function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  return { a, b, L, t, o, P, N: [o[0], o[1], 0] as V3 }
}
type Face = ReturnType<typeof face>
/** The same face shifted out by d (s unchanged). */
const shift = (F: Face, d: number): Face => face([F.a[0] + F.o[0] * d, F.a[1] + F.o[1] * d], [F.b[0] + F.o[0] * d, F.b[1] + F.o[1] * d])
const rect = (s0: number, s1: number, h0: number, h1: number): XY[] => [[s0, h0], [s1, h0], [s1, h1], [s0, h1]]

type Head = 'flat' | 'round' | 'point'
type Open = { s: number; w: number; h0: number; h1: number; head?: Head; hs?: number; lights?: number; trans?: number[]; fr?: number; glass?: 'win' | 'door' | 'none'; plain?: boolean; tracery?: boolean; low?: boolean; dep?: number }

function build(detail: boolean) {
  const brick = new Part(), brown = new Part(), stone = new Part(), win = new Part(), roof = new Part(), green = new Part()
  const ARC = detail ? 4 : 3

  // ----- basic solids ---------------------------------------------------------
  function flat(part: Part, F: Face, pts: XY[], d: number, side = 1) {
    for (const t of triangulate(pts)) poly(part, t.map(([s, h]: XY) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** A box on a face: s0..s1, h0..h1, d0..d1 out. `skip`: f(ront) k(back) l r t b. */
  function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') {
    const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
    if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
    if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** An axis-aligned box; skip: s(outh) n w e t b. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c: string) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
  }
  /** A thick plate: outline `pts` in the face plane, from depth d0 to d1. */
  function plate(part: Part, F: Face, pts0: XY[], d0: number, d1: number, back = false) {
    const pts = orient(pts0, true)
    flat(part, F, pts, d1)
    if (back) flat(part, F, pts, d0, -1)
    pts.forEach((p: XY, i: number) => {
      const q = pts[(i + 1) % pts.length], ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) < 1e-6) return
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [F.t[0] * dh, F.t[1] * dh, -ds])
    })
  }
  /** A surface of revolution [r, z][], rounded shading unless `flat`. */
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, o: { bottom?: boolean; ph?: number; flat?: boolean; top?: boolean } = {}) {
    const ph = o.ph ?? Math.PI / n
    const at = (r: number, z: number, i: number): V3 => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n), z]
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], dz = z1 - z0, dr = r1 - r0
      for (let i = 0; i < n; i++) {
        const m = ph + (2 * Math.PI * (i + 0.5)) / n
        const out: V3 = [Math.cos(m) * dz, Math.sin(m) * dz, -dr]
        const q = [at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + 1), at(r1, z1, i)]
        if (!o.flat) {
          const l = Math.hypot(dz, dr) || 1
          const nn = (j: number): V3 => { const a = ph + (2 * Math.PI * j) / n; return [(Math.cos(a) * dz) / l, (Math.sin(a) * dz) / l, -dr / l] }
          const u: number[] = [0, 0]
          if (r0 > 1e-6) part.tri(q[0], q[1], q[2], u, u, u, [nn(i), nn(i + 1), nn(i + 1)])
          if (r1 > 1e-6) part.tri(q[0], q[2], q[3], u, u, u, [nn(i), nn(i + 1), nn(i)])
        } else if (r0 < 1e-6) poly(part, [q[0], q[2], q[3]], out)
        else if (r1 < 1e-6) poly(part, [q[0], q[1], q[2]], out)
        else poly(part, q, out)
      }
    }
    const cap = (r: number, z: number, up: number) => { if (r > 1e-6) poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(r, z, i)), [0, 0, up]) }
    if (o.top !== false) cap(prof[prof.length - 1][0], prof[prof.length - 1][1], 1)
    if (o.bottom) cap(prof[0][0], prof[0][1], -1)
  }
  /** A capped tapered tube between two points. */
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 5 : 4) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), w = d.map((v: number) => v / l)
    const up = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
    let u = [up[1] * w[2] - up[2] * w[1], up[2] * w[0] - up[0] * w[2], up[0] * w[1] - up[1] * w[0]]; const lu = Math.hypot(...u); u = u.map((v: number) => v / lu)
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const dir = (i: number): V3 => { const c = Math.cos((2 * Math.PI * (i + 0.5)) / n), s = Math.sin((2 * Math.PI * (i + 0.5)) / n); return [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s] }
    const at = (p: V3, r: number, i: number): V3 => { const e = dir(i); return [p[0] + e[0] * r, p[1] + e[1] * r, p[2] + e[2] * r] }
    for (let i = 0; i < n; i++) {
      const e = dir(i), f = dir(i + 1), o: number[] = [0, 0], [p, q, r, s] = [at(a, r0, i), at(a, r0, i + 1), at(b, r1, i + 1), at(b, r1, i)]
      part.tri(p, q, r, o, o, o, [e, f, f]); part.tri(p, r, s, o, o, o, [e, f, e])
    }
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(a, r0, i)), [-w[0], -w[1], -w[2]])
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(b, r1, i)), [w[0], w[1], w[2]])
  }

  // ----- openings ---------------------------------------------------------------
  /** Outline of an opening, grown by g (feet not lowered). */
  function shape(o: Open, g = 0, n = ARC): XY[] {
    const a = o.w / 2 + g
    if (!o.head || o.head === 'flat') return rect(o.s - a, o.s + a, o.h0, o.h1 + g)
    const hs = o.hs ?? (o.head === 'round' ? o.h1 - o.w / 2 : o.h1 - o.w), pts: XY[] = [[o.s - a, o.h0], [o.s + a, o.h0]]
    if (o.head === 'round') {
      const ry = o.h1 - hs + g
      for (let i = 0; i <= 2 * n; i++) pts.push([o.s + a * Math.cos((Math.PI * i) / (2 * n)), hs + ry * Math.sin((Math.PI * i) / (2 * n))])
      return pts
    }
    // two-centred pointed arch, apex at h1 (+ g scaled)
    const a0 = o.w / 2, rise = o.h1 - hs, c = (rise * rise - a0 * a0) / (2 * a0), r = a0 + c + g, th = Math.acos(Math.min(1, c / r))
    for (let i = 0; i <= n; i++) pts.push([o.s - c + r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    for (let i = n - 1; i >= 0; i--) pts.push([o.s + c - r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    return pts
  }
  /** Reveal round an opening, facing into it. */
  function reveal(part: Part, F: Face, pts0: XY[], d0: number, d1: number) {
    const r = orient(pts0, true)
    r.forEach((p: XY, i: number) => {
      const q = r[(i + 1) % r.length], ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) > 1e-6) poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [-F.t[0] * dh, -F.t[1] * dh, ds])
    })
  }
  /** The band between an opening and its outline grown by g, d proud. */
  function surround(part: Part, F: Face, o: Open, g: number, d: number, d0 = 0) {
    if (!o.head || o.head === 'flat') {
      const a = o.w / 2
      fbox(part, F, o.s - a - g, o.s - a, o.h0, o.h1, d0, d, 'kt')
      fbox(part, F, o.s + a, o.s + a + g, o.h0, o.h1, d0, d, 'kt')
      fbox(part, F, o.s - a - g, o.s + a + g, o.h1, o.h1 + g, d0, d)
      return
    }
    const A = shape(o, 0).slice(1), B = shape(o, g).slice(1), n = A.length
    A.push([o.s - o.w / 2, o.h0]); B.push([o.s - o.w / 2 - g, o.h0])
    for (let i = 0; i < n; i++) {
      const [p, q, u, v] = [A[i], A[i + 1], B[i + 1], B[i]]
      poly(part, [F.P(p[0], p[1], d), F.P(q[0], q[1], d), F.P(u[0], u[1], d), F.P(v[0], v[1], d)], F.N)
      const no = (a: XY, b: XY, k: number): V3 => [F.t[0] * (b[1] - a[1]) * k, F.t[1] * (b[1] - a[1]) * k, -(b[0] - a[0]) * k]
      poly(part, [F.P(v[0], v[1], d0), F.P(u[0], u[1], d0), F.P(u[0], u[1], d), F.P(v[0], v[1], d)], no(v, u, 1))
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d), F.P(p[0], p[1], d)], no(p, q, -1))
    }
  }
  /**
   * A wall over `outline` with openings. Detail: real holes with reveals,
   * glass at the back, stone mullions and transoms. Low: flat panels, stone
   * at 0.06 and glass at 0.12 proud.
   */
  function wall(part: Part, F: Face, outline: XY[], opens: Open[], rev: Part = stone) {
    if (!detail) {
      const cut = opens.filter((o: Open) => o.glass === 'none')
      for (const t of triangulate(outline, cut.map((o: Open) => shape(o)))) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N)
      for (const o of opens) {
        if (o.glass === 'none') { reveal(rev, F, shape(o), -(o.dep ?? 0.6), 0); continue }
        if (o.low === false) continue
        const fr = o.fr ?? 0.2
        if (fr > 0) flat(stone, F, shape(o, fr), 0.06)
        flat(o.glass === 'door' ? roof : win, F, shape(o), fr > 0 ? 0.12 : 0.06)
      }
      return
    }
    for (const t of triangulate(outline, opens.map((o: Open) => shape(o)))) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N)
    for (const o of opens) {
      const dep = o.dep ?? 0.24
      reveal(rev, F, shape(o), -dep, 0)
      if (o.glass !== 'none') flat(o.glass === 'door' ? roof : win, F, shape(o), -dep)
      const fr = o.fr ?? 0.16
      if (fr > 0) {
        if ((!o.head || o.head === 'flat') && o.h1 - o.h0 < 4.5) {
          const a = o.w / 2
          flat(stone, F, rect(o.s - a - fr, o.s - a, o.h0, o.h1), 0.06); flat(stone, F, rect(o.s + a, o.s + a + fr, o.h0, o.h1), 0.06); flat(stone, F, rect(o.s - a - fr, o.s + a + fr, o.h1, o.h1 + fr), 0.06)
        } else surround(stone, F, o, fr, 0.08)
        if (!o.plain) fbox(stone, F, o.s - o.w / 2 - fr - 0.06, o.s + o.w / 2 + fr + 0.06, o.h0 - 0.16, o.h0, 0, 0.14)
      }
      if (o.glass === 'none') continue
      const top = o.head && o.head !== 'flat' ? (o.hs ?? o.h1 - o.w / 2) : o.h1, d = -dep + 0.1, b = 0.045
      const n = o.lights ?? 1
      for (let i = 1; i < n; i++) { const s = o.s - o.w / 2 + (o.w * i) / n; if (o.w / n > 0.8 || o.h1 - o.h0 > 4.5) fbox(stone, F, s - b, s + b, o.h0, top, -dep, d + 0.04, 'ktb'); else flat(stone, F, rect(s - b, s + b, o.h0, top), -dep + 0.07) }
      for (const h of o.trans ?? []) flat(stone, F, rect(o.s - o.w / 2, o.s + o.w / 2, h - b, h + b), -dep + 0.07)
      if (o.tracery) tracery(F, o, -dep)
    }
  }
  /** A bar between two points in the face plane. */
  function bar(part: Part, F: Face, p: XY, q: XY, w: number, d0: number, d1: number, thin = false) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * (w / 2), ny = ((q[0] - p[0]) / l) * (w / 2)
    const c: XY[] = [[p[0] + nx, p[1] + ny], [p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny]]
    poly(part, c.map(([s, h]: XY) => F.P(s, h, d1)), F.N)
    if (thin) return
    for (const [a, b, k] of [[c[0], c[3], 1], [c[1], c[2], -1]] as [XY, XY, number][]) poly(part, [F.P(a[0], a[1], d0), F.P(b[0], b[1], d0), F.P(b[0], b[1], d1), F.P(a[0], a[1], d1)], [F.t[0] * nx * k, F.t[1] * nx * k, ny * k])
  }
  function ringBars(part: Part, F: Face, s: number, h: number, r: number, w: number, d0: number, d1: number, n = 6, a0 = 0, a1 = 2 * Math.PI) {
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n
      bar(part, F, [s + r * Math.cos(a), h + r * Math.sin(a)], [s + r * Math.cos(b), h + r * Math.sin(b)], w, d0, d1, true)
    }
  }
  /** Gothic window head: pointed light heads, circles over them. */
  function tracery(F: Face, o: Open, d0: number) {
    const n = o.lights ?? 2, lw = o.w / n, hs = o.hs as number, d1 = d0 + 0.14, w = 0.09
    for (let i = 0; i < n; i++) {
      const c = o.s - o.w / 2 + lw * (i + 0.5), a = lw / 2, r = lw * 0.95
      const arc = (sg: number) => { let p: XY = [c + sg * a, hs]; for (let k = 1; k <= 2; k++) { const th = (Math.acos((r - a) / r) * k) / 2, q: XY = [c + sg * (r * Math.cos(th) - (r - a)), hs + r * Math.sin(th)]; bar(stone, F, p, q, w, d0, d1, true); p = q } }
      arc(1); arc(-1)
    }
    const rise = o.h1 - hs
    if (n === 2) ringBars(stone, F, o.s, hs + rise * 0.6, lw * 0.44, w, d0, d1)
    else {
      ringBars(stone, F, o.s, hs + rise * 0.68, lw * 0.42, w, d0, d1)
      for (const g of [-1, 1]) ringBars(stone, F, o.s + g * lw * 0.55, hs + rise * 0.42, lw * 0.34, w, d0, d1, 5)
    }
  }

  // ----- ornament -----------------------------------------------------------------
  /** A standing robed figure. */
  function figure(part: Part, x: number, y: number, z: number, h: number, dir: XY = [0, -1], arm = 0) {
    const k = h / 1.9
    if (!detail) {
      lathe(part, x, y, [[0.28 * k, z], [0.32 * k, z + 1.35 * k], [0, z + 1.95 * k]], 4)
      return
    }
    lathe(part, x, y, [[0.29 * k, z], [0.23 * k, z + 0.8 * k], [0.32 * k, z + 1.36 * k], [0.09 * k, z + 1.54 * k]], 5, { top: false })
    lathe(part, x, y, [[0.08 * k, z + 1.5 * k], [0.16 * k, z + 1.72 * k], [0, z + 1.94 * k]], 4)
    const t: XY = [-dir[1], dir[0]]
    const p = (a: number, b: number, c: number): V3 => [x + (t[0] * a + dir[0] * b) * k, y + (t[1] * a + dir[1] * b) * k, z + c * k]
    if (h < 1.6 && !arm) return
    if (arm) limb(part, p(-0.26, 0, 1.34), p(-0.46, 0.18, 2.0), 0.09 * k, 0.05 * k, 3)
    else limb(part, p(-0.29, 0.02, 1.34), p(-0.2, 0.3, 0.98), 0.09 * k, 0.06 * k, 3)
    limb(part, p(0.29, 0.02, 1.34), p(0.22, 0.28, 0.95), 0.09 * k, 0.06 * k, 3)
  }
  function obelisk(x: number, y: number, z: number, h: number, w = 0.34) {
    if (!detail) { lathe(stone, x, y, [[w * 0.75, z], [0, z + h]], 4, { ph: Math.PI / 4 }); return }
    box(stone, x - w / 2, x + w / 2, y - w / 2, y + w / 2, z, z + h * 0.16)
    lathe(stone, x, y, [[w * 0.5, z + h * 0.16], [w * 0.2, z + h * 0.9], [0, z + h]], 4, { ph: Math.PI / 4, flat: true })
  }
  function ballFinial(x: number, y: number, z: number, h: number, r = 0.24, part: Part = stone) {
    if (!detail) { lathe(part, x, y, [[r * 0.8, z], [r, z + h * 0.3], [0, z + h]], 4); return }
    lathe(part, x, y, [[r * 0.5, z], [r, z + h * 0.24], [r * 0.32, z + h * 0.46], [0, z + h]], 6)
  }
  /** A balustrade along a-b (outer side = right of travel). `posts` at s positions carry finials. */
  function balustrade(a: XY, b: XY, z: number, h: number, posts: number[], fin: ('ball' | 'spire' | 'none')[] = [], t = 0.3, step = 0.68) {
    const F = face(a, b), L = F.L
    if (!detail) {
      // rail and open bays are too fine: a low solid parapet with the posts standing out of it
      fbox(stone, F, 0, L, z, z + h, -t, 0, 'b')
      posts.forEach((p: number, i: number) => { if (fin[i] && fin[i] !== 'none') ballFinial(...(F.P(p, 0, -t / 2).slice(0, 2) as XY), z + h, 1.35, 0.22) })
      return
    }
    fbox(stone, F, 0, L, z, z + 0.1, -t - 0.03, 0.03, 'b')
    fbox(stone, F, 0, L, z + h - 0.15, z + h, -t - 0.05, 0.05, '')
    const ps = [...posts].sort((x: number, y: number) => x - y)
    ps.forEach((p: number) => {
      fbox(stone, F, p - 0.24, p + 0.24, z, z + h - 0.15, -t - 0.02, 0.07, 'tb')
      flat(green, F, rect(p - 0.13, p + 0.13, z + 0.22, z + h - 0.28), 0.13)
    })
    posts.forEach((p: number, i: number) => { if (fin[i] && fin[i] !== 'none') { const q = F.P(p, 0, -t / 2); ballFinial(q[0], q[1], z + h, fin[i] === 'ball' ? 1.55 : 1.6, fin[i] === 'ball' ? 0.24 : 0.2) } })
    const st = [0, ...ps, L]
    for (let i = 0; i < st.length - 1; i++) {
      const s0 = st[i] + (i ? 0.26 : 0.05), s1 = st[i + 1] - (i < st.length - 2 ? 0.26 : 0.05), n = Math.round((s1 - s0) / step)
      if (s1 - s0 < 0.3) continue
      for (let k = 0; k < Math.max(1, n); k++) {
        const c = s0 + ((k + 0.5) * (s1 - s0)) / Math.max(1, n), q = F.P(c, 0, -t / 2)
        lathe(stone, q[0], q[1], [[0.13, z + 0.1], [0.08, z + h - 0.15]], 4, { ph: Math.atan2(F.t[1], F.t[0]) + Math.PI / 4, top: false })
      }
    }
  }
  /** A cornice run on a face: a deep moulding with an optional corbel row under it. */
  function cornice(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number, skip = 'k') {
    if (detail) {
      const m = h0 + (h1 - h0) * 0.45
      fbox(part, F, s0, s1, h0, m, 0, d * 0.55, skip + 't')
      fbox(part, F, s0 - (skip.includes('l') ? 0 : 0.0), s1, m, h1, 0, d, skip)
    } else fbox(part, F, s0, s1, h0, h1, 0, d, skip)
  }
  /** Lion-head consoles. */
  function consoles(F: Face, at: number[], h0: number, h1: number, d: number) {
    if (!detail) return
    for (const s of at) { const a = s - 0.17, b = s + 0.17, P = F.P; poly(stone, [P(a, h0, 0.07), P(b, h0, 0.07), P(b, h1, d), P(a, h1, d)], [F.N[0], F.N[1], -0.3]); poly(stone, [P(a, h0, 0.07), P(a, h1, d), P(a, h1, 0)], [-F.t[0], -F.t[1], 0]); poly(stone, [P(b, h0, 0.07), P(b, h1, d), P(b, h1, 0)], [F.t[0], F.t[1], 0]) }
  }
  /** Flat relief in a frieze: alternating lozenges and scroll arcs on the red ground. */
  function relief(F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, pitch: number) {
    if (!detail) return
    const n = Math.max(1, Math.round((s1 - s0) / pitch)), h = (h0 + h1) / 2, a = (h1 - h0) / 2
    for (let i = 0; i < n; i++) {
      const c = s0 + ((i + 0.5) * (s1 - s0)) / n, w = (s1 - s0) / n / 2
      const q: XY[] = [[c - w * 0.42, h], [c, h - a * 0.7], [c + w * 0.42, h], [c, h + a * 0.7]]
      const ap = F.P(c, h, d0 + 0.13)
      q.forEach((p: XY, k: number) => { const r = q[(k + 1) % 4]; poly(stone, [F.P(p[0], p[1], d0), F.P(r[0], r[1], d0), ap], [F.N[0] + F.t[0] * (p[0] + r[0] - 2 * c), F.N[1] + F.t[1] * (p[0] + r[0] - 2 * c), p[1] + r[1] - 2 * h]) })
      for (const g of [-1, 1]) flat(stone, F, orient([[c + g * w * 0.98, h - a * 0.75], [c + g * w * 0.98, h + a * 0.75], [c + g * w * 0.55, h]], true), d0 + 0.06)
    }
  }
  /** A pediment hood over a window: triangle or segment. */
  function hood(F: Face, s: number, w: number, h: number, rise: number, seg: boolean, d = 0.32) {
    const a = w / 2, pts: XY[] = [[s - a, h], [s + a, h], [s + a, h + 0.14]]
    if (seg) { const r = (a * a + rise * rise) / (2 * rise), n = detail ? 6 : 3, th = Math.asin(a / r); for (let i = 1; i < n; i++) { const t = th - (2 * th * i) / n; pts.push([s + r * Math.sin(t), h + 0.14 + rise - r + r * Math.cos(t)]) } }
    else pts.push([s, h + 0.14 + rise])
    pts.push([s - a, h + 0.14])
    plate(stone, F, pts, 0, d)
    if (detail) { // the recessed tympanum reads as a brick-red field with a boss
      const g: XY[] = seg ? pts.slice(2).map(([x, y]: XY): XY => [s + (x - s) * 0.78, h + 0.14 + Math.max(0, y - h - 0.14) * 0.72]) : [[s + a * 0.72, h + 0.16], [s, h + 0.14 + rise * 0.78], [s - a * 0.72, h + 0.16]]
      flat(brick, F, orient(g, true), d + 0.06)
      const q = F.P(s, h + 0.14 + rise * 0.36, d + 0.06), q2 = F.P(s, h + 0.14 + rise * 0.36, d + 0.16)
      limb(stone, q, q2, rise * 0.24, rise * 0.14, 3)
    }
  }
  /** An S-scroll wing beside a gable tier, as a plate: from (s0,h0) outer foot up to (s1,h1). */
  function scroll(part: Part, F: Face, sIn: number, sOut: number, h0: number, h1: number, d0: number, d1: number, boss = false) {
    const w = sOut - sIn, h = h1 - h0
    const prof: XY[] = detail && Math.abs(w) > 0.8
      ? [[0, 0], [1, 0], [1, 0.22], [0.8, 0.3], [0.64, 0.22], [0.46, 0.45], [0.46, 0.7], [0.26, 0.74], [0.1, 1], [0, 1]]
      : [[0, 0], [1, 0], [0.4, 0.4], [0, 1]]
    plate(part, F, prof.map(([u, v]: XY): XY => [sIn + u * w, h0 + v * h]), d0, d1, true)
    if (detail && boss) for (const [u, v, r] of [[0.82, 0.15, 0.13]] as [number, number, number][]) {
      const rr = Math.min(Math.abs(w), h) * r, c = F.P(sIn + u * w, h0 + v * h, d1), e = F.P(sIn + u * w, h0 + v * h, d1 + 0.08)
      limb(part, c, e, rr, rr * 0.7, 5)
    }
  }
  /** Closed gabled roof prism running back into a slope, with a pediment front. */
  function gablet(rp: Part, fp: Part, F: Face, s: number, half: number, z0: number, z1: number, d1: number, d0: number) {
    const P = F.P, a = s - half, b = s + half
    poly(fp, [P(a, z0, d1), P(b, z0, d1), P(s, z1, d1)], F.N)
    poly(rp, [P(a, z0, d1), P(s, z1, d1), P(s, z1, d0), P(a, z0, d0)], [-F.t[0] * (z1 - z0), -F.t[1] * (z1 - z0), half])
    poly(rp, [P(b, z0, d1), P(b, z0, d0), P(s, z1, d0), P(s, z1, d1)], [F.t[0] * (z1 - z0), F.t[1] * (z1 - z0), half])
    poly(rp, [P(a, z0, d0), P(b, z0, d0), P(b, z0, d1), P(a, z0, d1)], [0, 0, -1])
  }

  // ===== THE OLD TOWN HALL ======================================================
  const XC = -9.15, OX0 = -29.75, OX1 = 11.45, YF = -36.1, YN = -20.05
  const G = 0.25 // market pavement
  const m = (d: number) => [XC - d, XC + d]
  const FS = face([OX0, YF], [OX1, YF]) // the front, s = x - OX0
  const sx = (x: number) => x - OX0
  const pitch = 3.71, colX = Array.from({ length: 12 }, (_: unknown, i: number) => XC + (i - 5.5) * pitch)
  // --- front wall: arcade windows under the vault, tall windows above
  const frontOpen: Open[] = []
  for (let i = 0; i < 11; i++) frontOpen.push({ s: sx(XC + (i - 5) * pitch), w: 1.35, h0: 2.1, h1: 4.25, lights: 2, trans: [2.85], fr: 0.14, plain: true })
  const tall: [number, number, number][] = [[18.0, 1.75, 2], [14.6, 2.35, 3], [11.05, 2.2, 3], [7.45, 2.3, 3]]
  for (const [d, w, n] of tall) for (const x of m(d)) frontOpen.push({ s: sx(x), w, h0: 8.1, h1: 13.1, lights: n, trans: [9.85], fr: 0.18, plain: true })
  wall(brick, FS, rect(0, sx(OX1), 0, 14.7), frontOpen)
  for (const [d, w] of tall) for (const x of m(d)) hood(FS, sx(x), w + 0.85, 13.3, d === 14.6 || d === 7.45 ? 0.62 : 0.6, d === 14.6 || d === 7.45)
  if (detail) for (const [d, w] of tall) for (const x of m(d)) { // small figure on the hood, vases beside it
    lathe(stone, x, YF - 0.16, [[0.13, 13.98], [0, 14.7]], 5)
  }
  /** A statue on a console under a slender canopy, against a face. */
  function wallStatue(F: Face, s: number, z = 8.15) {
    const p = F.P(s, 0, 0.42), dir: XY = [F.N[0], F.N[1]]
    const q = F.P(s, 0, 0.32)
    if (detail) lathe(stone, q[0], q[1], [[0, z], [0.4, z + 0.6]], 5)
    else lathe(stone, q[0], q[1], [[0, z], [0.36, z + 0.6]], 4)
    figure(stone, p[0], p[1], z + 0.6, 2.0, dir)
    if (detail) {
      lathe(stone, q[0], q[1], [[0.34, z + 2.85], [0.34, z + 3.2], [0.15, z + 3.6], [0, z + 5.05]], 5, { bottom: true })
      fbox(stone, F, s - 0.09, s + 0.09, z + 3.0, z + 4.2, 0, 0.3, 'k')
    } else lathe(stone, q[0], q[1], [[0.32, z + 3.0], [0, z + 5.0]], 4, { bottom: true })
  }
  for (const d of [19.6, 16.4, 12.85, 9.3]) for (const x of m(d)) wallStatue(FS, sx(x))

  // --- arcade
  const AY = -39.05, AT = 0.6, ZS = 3.35, ZA = 6.2, AB = AY + AT // front plane, thickness, springing, entablature foot
  const AX0 = colX[0] - 0.35, AX1 = colX[11] + 0.35
  const FA = face([AX0, AY], [AX1, AY]), ax = (x: number) => x - AX0
  const CV = 4.95 // crown of the vault
  for (const F of [FA]) {
    // one plate with eleven round notches cut from below
    const pts: XY[] = [[0, ZS]]
    for (let i = 0; i < 11; i++) { const c = ax((colX[i] + colX[i + 1]) / 2), r = 1.55, n = detail ? 10 : 5; for (let k = 0; k <= n; k++) pts.push([c - r * Math.cos((Math.PI * k) / n), ZS + r * Math.sin((Math.PI * k) / n)]) }
    pts.push([F.L, ZS], [F.L, ZA], [0, ZA])
    plate(stone, F, pts, -AT, 0, true)
    for (let i = 0; i < 11; i++) if (detail) {
      const o: Open = { s: ax((colX[i] + colX[i + 1]) / 2), w: 3.1, h0: ZS, h1: ZS + 1.55, head: 'round', hs: ZS }
      const A = shape(o, 0, 5).slice(2), B = shape(o, 0.28, 5).slice(2)
      for (let k = 0; k < 10; k++) flat(stone, F, orient([A[k], A[k + 1], B[k + 1], B[k]], true), 0.07)
    }
    // red spandrels and frieze
    for (let i = 0; i <= 11; i++) {
      const c = ax(colX[i]), l = i > 0, r = i < 11, k = detail ? 0.07 : 0.06, up = 5.42
      const q: XY[] = [[c - (l ? 0.95 : 0.1), up], [c + (r ? 0.95 : 0.1), up], [c + (r ? 0.18 : 0.1), 4.3], [c - (l ? 0.18 : 0.1), 4.3]]
      flat(brick, F, orient(q, true), k)
      if (detail) {
        // the shield or cartouche over each column
        const w = i >= 4 && i <= 7 ? 0.36 : 0.22, h0 = i >= 4 && i <= 7 ? 3.95 : 4.45
        fbox(i >= 4 && i <= 7 ? stone : green, F, c - w * 0.7, c + w * 0.7, h0, 5.35, 0, 0.17)
        if (i >= 4 && i <= 7) { const p = F.P(c, 4.6, 0.17), e = F.P(c, 4.6, 0.3); limb(stone, p, e, 0.36, 0.26, 6) }
        // reclining figures in the spandrels
        for (const g of [-1, 1]) if ((g < 0 && l) || (g > 0 && r)) limb(stone, F.P(c + g * 0.42, 5.0, 0.1), F.P(c + g * 0.86, 5.32, 0.1), 0.12, 0.08, 3)
      }
    }
    if (detail) fbox(stone, F, 0, F.L, 5.42, 5.56, 0, 0.12)
    flat(brick, F, rect(0.05, F.L - 0.05, 5.56, 6.2), 0.06)
    for (let i = 0; i < 11; i++) relief(F, ax(colX[i]) + 0.3, ax(colX[i + 1]) - 0.3, 5.6, 6.16, 0.06, 0.98)
    consoles(F, colX.map((x: number) => ax(x)), 5.58, 6.2, 0.34)
  }
  // returns at both ends: a stilted arch between the corner column and the wall
  for (const [x, F] of [[AX0, face([AX0, YF], [AX0, AY])], [AX1, face([AX1, AY], [AX1, YF])]] as [number, Face][]) {
    const w = 2.1, s = x === AX0 ? w / 2 + 0.15 : F.L - 0.15 - w / 2, r = w / 2, n = detail ? 8 : 3, zs = CV - r - 0.03
    const pts: XY[] = [[0, ZS], [s - r, ZS]]
    for (let k = 0; k <= n; k++) pts.push([s - r * Math.cos((Math.PI * k) / n), zs + r * Math.sin((Math.PI * k) / n)])
    pts.push([s + r, ZS], [F.L, ZS], [F.L, ZA], [0, ZA])
    plate(stone, F, pts, -0.5, 0, true)
    if (detail) fbox(stone, F, 0, F.L, 5.42, 5.56, 0, 0.1)
    flat(brick, F, rect(0.05, F.L - 0.05, 5.56, 6.2), 0.06)
    relief(F, 0.3, F.L - 0.3, 5.6, 6.16, 0.06, 1.1)
  }
  // columns
  for (const x of colX) {
    const y = AY + 0.32
    if (detail) {
      lathe(stone, x, y, [[0.47, 0], [0.47, 0.42], [0.34, 0.62], [0.29, 2.98], [0.42, 3.2]], 8, { top: false })
      box(stone, x - 0.45, x + 0.45, y - 0.42, y + 0.44, 3.2, ZS, '')
    } else {
      lathe(stone, x, y, [[0.37, 0], [0.3, 2.95], [0.47, ZS]], 5)
    }
  }
  // ceiling: groin vaults with brick ribs (detail), a flat soffit (low)
  if (detail) {
    const D0 = AB, D1 = YF, hy = (D1 - D0) / 2, cy = (D0 + D1) / 2, N = 4
    for (let b = 0; b < 11; b++) {
      const cx = (colX[b] + colX[b + 1]) / 2, hx = pitch / 2, H = CV - ZS + 0.02
      const f = (t: number) => Math.sqrt(Math.max(0, 1 - Math.min(1, t * t)))
      const z = (u: number, v: number) => ZS + H * Math.max(f(u), f(v))
      const P = (u: number, v: number, dz = 0): V3 => [cx + u * hx, cy + v * hy, z(u, v) + dz]
      const g = Array.from({ length: N + 1 }, (_: unknown, i: number) => Math.sin(((i / N) * 2 - 1) * (Math.PI / 2)))
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const [a, c, d, e] = [P(g[i], g[j]), P(g[i + 1], g[j]), P(g[i + 1], g[j + 1]), P(g[i], g[j + 1])]
        if ((i < N / 2) === (j < N / 2)) { poly(stone, [a, c, d], [0, 0, -1]); poly(stone, [a, d, e], [0, 0, -1]) } else { poly(stone, [a, c, e], [0, 0, -1]); poly(stone, [c, d, e], [0, 0, -1]) }
      }
      for (const sg of [1, -1]) for (let i = 0; i < N; i++) {
        const a = P(g[i], sg * g[i]), c = P(g[i + 1], sg * g[i + 1]), l = Math.hypot(hx, hy), nx = (-sg * hy / l) * 0.1, ny = (hx / l) * 0.1
        const off = (p: V3, k: number, e: number): V3 => [p[0] + nx * k, p[1] + ny * k, p[2] - e]
        for (const k of [1, -1]) poly(brick, [off(a, 0, 0.15), off(c, 0, 0.15), off(c, k, -0.03), off(a, k, -0.03)], [nx * k, ny * k, -0.05])
      }
    }
    // consoles carrying the ribs on the wall, and the stone bench
    for (let i = 1; i < 11; i++) fbox(stone, FS, sx(colX[i]) - 0.2, sx(colX[i]) + 0.2, 2.75, ZS, 0, 0.28)
    for (let i = 0; i < 11; i++) { const c = sx((colX[i] + colX[i + 1]) / 2); fbox(stone, FS, c - 1.35, c + 1.35, 0, G + 0.45, 0, 0.42, 'kb') }
  } else poly(stone, [[AX0, AB, CV], [AX1, AB, CV], [AX1, YF, CV], [AX0, YF, CV]], [0, 0, -1])
  // cornice slab = balcony floor
  box(stone, AX0 - 0.3, AX1 + 0.3, AY - 0.3, YF, ZA, 6.62)
  if (detail) box(stone, AX0 - 0.42, AX1 + 0.42, AY - 0.42, YF, 6.44, 6.66)
  const BF = detail ? 6.66 : 6.62
  // pierced balcony parapet, either side of the bay
  const BH = 1.1, BXL = XC - 5.9, BXR = XC + 5.9
  function parapet(a: XY, b: XY, posts: number[]) {
    const F = face(a, b), L = F.L
    if (!detail) { fbox(stone, F, 0, L, BF, BF + BH, -0.28, 0, 'b'); return }
    fbox(stone, F, 0, L, BF, BF + 0.12, -0.28, 0, 'b')
    fbox(stone, F, 0, L, BF + BH - 0.14, BF + BH, -0.34, 0.06, '')
    for (const p of posts) { fbox(stone, F, p - 0.2, p + 0.2, BF, BF + BH - 0.14, -0.32, 0.1, 'tb') }
    const h0 = BF + 0.12, h1 = BF + BH - 0.14, hm = (h0 + h1) / 2, r = (h1 - h0) / 2
    for (let i = 0; i < posts.length - 1; i++) {
      const s0 = posts[i] + 0.2, s1 = posts[i + 1] - 0.2, n = Math.max(1, Math.round((s1 - s0) / 1.2))
      for (let k = 0; k < n; k++) {
        const w = (s1 - s0) / n, c = s0 + (k + 0.5) * w
        // a ring with two S-arms: strapwork as thick pierced bars
        const pr = (p: XY, q: XY) => pbar(F, p, q, 0.13)
        const R = r * 0.62, K = 4
        for (let j = 0; j < K; j++) { const t0 = (2 * Math.PI * j) / K, t1 = (2 * Math.PI * (j + 1)) / K; pr([c + R * Math.cos(t0), hm + R * Math.sin(t0)], [c + R * Math.cos(t1), hm + R * Math.sin(t1)]) }
        pr([c - w / 2, h0], [c - R * 0.8, hm - R * 0.5]); pr([c + w / 2, h1], [c + R * 0.8, hm + R * 0.5])
        pr([c - w / 2, h1], [c - R * 0.8, hm + R * 0.5]); pr([c + w / 2, h0], [c + R * 0.8, hm - R * 0.5])
      }
    }
  }
  /** A free-standing bar (all four sides) in a parapet's plane. */
  function pbar(F: Face, p: XY, q: XY, w: number) {
    bar(stone, F, p, q, w, -0.12, -0.12, true)
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * (w / 2), ny = ((q[0] - p[0]) / l) * (w / 2)
    poly(stone, [F.P(p[0] + nx, p[1] + ny, -0.12), F.P(p[0] - nx, p[1] - ny, -0.12), F.P(q[0] - nx, q[1] - ny, -0.12), F.P(q[0] + nx, q[1] + ny, -0.12)], [-F.N[0], -F.N[1], 0])
  }
  const PY = AY - 0.02
  const postsL = colX.slice(0, 5).map((x: number) => x - AX0).map((v: number, i: number) => (i === 0 ? 0.2 : v)); postsL[4] = BXL - AX0 - 0.2
  parapet([AX0, PY], [BXL, PY], postsL)
  const postsR = colX.slice(7).map((x: number) => x - BXR); postsR[0] = 0.2; postsR[4] = AX1 - BXR - 0.2
  parapet([BXR, PY], [AX1, PY], postsR)
  parapet([AX0, YF], [AX0, PY + 0.28], [0.2, YF - PY - 0.6])
  parapet([AX1, PY + 0.28], [AX1, YF], [0.2, YF - PY - 0.6])
  if (detail) for (const x of [AX0 + 0.2, AX1 - 0.2]) { lathe(stone, x, PY + 0.14, [[0.25, BF + BH], [0.32, BF + BH + 0.3], [0.12, BF + BH + 0.62]], 6); for (const g of [-0.14, 0.14]) obelisk(x + g, PY + 0.14, BF + BH + 0.5, 1.25, 0.2) }

  // --- the bay (three bays over the middle arches)
  const BY = -38.85, BC1 = 15.15, BC2 = 16.2
  const FB = face([BXL, BY], [BXR, BY]), bs = (x: number) => x - BXL
  const bayOpen: Open[] = [], bw = [XC - 3.68, XC, XC + 3.68]
  for (const c of bw) for (const g of [-1, 1]) for (const [h0, h1, tr] of [[6.95, 9.95, 7.85], [11.25, 14.45, 0]] as [number, number, number][]) {
    if (detail) bayOpen.push({ s: bs(c + g * 0.7), w: 1.12, h0, h1, lights: 2, trans: tr ? [tr] : [], fr: 0, dep: 0.3 })
    else if (g > 0) bayOpen.push({ s: bs(c), w: 2.62, h0, h1, fr: 0 })
  }
  wall(stone, FB, rect(0, FB.L, BF, BC1), bayOpen)
  for (const F of [face([BXL, YF], [BXL, BY]), face([BXR, BY], [BXR, YF])]) wall(stone, F, rect(0, F.L, BF, BC1), [[6.95, 9.95], [11.25, 14.45]].map(([h0, h1]: number[]): Open => ({ s: F.L / 2, w: 1.5, h0, h1, lights: 2, fr: 0, dep: 0.3 })))
  // engaged columns on pedestals, both storeys
  for (const dx of [-5.5, -1.84, 1.84, 5.5]) {
    const x = XC + dx
    if (detail) for (const [h0, h1] of [[BF, 10.0], [10.75, 14.6]]) {
      box(stone, x - 0.27, x + 0.27, BY - 0.42, BY, h0, h0 + 0.85, 'nb')
      lathe(stone, x, BY - 0.2, [[0.19, h0 + 0.85], [0.18, h0 + 1.7], [0.15, h1 - 0.3], [0.25, h1]], 6)
    } else for (const [h0, h1] of [[BF, 10.0], [10.75, 14.6]]) fbox(stone, FB, bs(x) - 0.24, bs(x) + 0.24, h0, h1, 0, 0.34, 'ktb')
  }
  if (detail) for (const c of bw) for (const [h0, h1] of [[6.95, 10.0], [11.25, 14.6]]) lathe(stone, c, BY - 0.06, [[0.13, h0], [0.09, h1 - 0.3], [0.17, h1]], 5, { top: false })
  if (!detail) for (const c of bw) for (const [h0, h1] of [[6.95, 9.95], [11.25, 14.45]]) flat(stone, FB, rect(bs(c) - 0.13, bs(c) + 0.13, h0, h1), 0.12)
  // the entablature between the storeys, with a red frieze
  for (const F of [FB, face([BXL, YF], [BXL, BY]), face([BXR, BY], [BXR, YF])]) {
    const e = F === FB ? 0.2 : 0
    if (!detail) { fbox(stone, F, -e, F.L + e, 10.0, 10.75, 0, 0.36); flat(brick, F, rect(0.05, F.L - 0.05, 10.2, 10.55), 0.42); continue }
    fbox(stone, F, -e, F.L + e, 10.0, 10.2, 0, 0.36)
    fbox(brick, F, 0.02, F.L - 0.02, 10.2, 10.6, 0, 0.12, 'ktb')
    relief(F, 0.2, F.L - 0.2, 10.22, 10.58, 0.12, 1.1)
    fbox(stone, F, -e, F.L + e, 10.6, 10.78, 0, 0.4)
  }
  // crowning frieze and cornice
  function crown(F: Face, h0: number, hc: number, h1: number, d: number, e0: number, e1: number, at: number[]) {
    if (detail) flat(stone, F, rect(0, F.L, h0, h0 + 0.12), 0.12)
    flat(brick, F, rect(0, F.L, h0 - 0.1, hc), 0.06)
    relief(F, 0.3, F.L - 0.3, h0 + 0.14, hc - 0.04, 0.06, 1.25)
    consoles(F, at, h0 + 0.1, hc, d * 0.62)
    if (detail) fbox(stone, F, -e0 * 0.6, F.L + e1 * 0.6, hc, hc + (h1 - hc) * 0.4, 0, d * 0.62)
    fbox(stone, F, -e0, F.L + e1, detail ? hc + (h1 - hc) * 0.4 : hc, h1, 0, d, 'k')
  }
  const cD = 0.85
  const grid = (L: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => 0.35 + ((L - 0.7) * i) / (n - 1))
  crown(FB, 14.6, 15.5, BC2, 0.7, 0.7, 0.7, bw.flatMap((c: number) => [bs(c) - 1.84, bs(c)]).concat([bs(XC + 5.5)]))
  crown(face([BXL, YF - cD], [BXL, BY]), 14.6, 15.5, BC2, 0.7, 0, 0, [])
  crown(face([BXR, BY], [BXR, YF - cD]), 14.6, 15.5, BC2, 0.7, 0, 0, [])
  box(stone, BXL + 0.01, BXR - 0.01, BY + 0.01, YF, BC2 - 0.05, BC2, 'sn')

  // --- main cornice, balustrade
  const EC = 16.0, WC = -28.35, EE = -28.0
  const FW = face([OX0, YN], [OX0, YF]), FE = face([OX1, YF], [OX1, YN])
  crown(face([OX0, YF], [BXL, YF]), 14.7, 15.4, EC, cD, cD, 0, grid(BXL - OX0, 9))
  crown(face([BXR, YF], [OX1, YF]), 14.7, 15.4, EC, cD, 0, cD, grid(OX1 - BXR, 9))
  crown(FW, 14.7, 15.4, EC, cD, 0, 0, [2.05, 4.45, 7.15, 9.85, 12.45, 14.75])
  crown(FE, 14.7, 15.4, EC, cD, 0, 0, [1.3, 3.6, 6.3, 9.0, 11.7, 14.4])
  // gutter walk on the cornice, under the roof's edge
  box(stone, OX0, OX1, YF, YN, EC - 0.04, EC, 'nwe')
  const by = YF - cD + 0.1
  const fl = (XC - 6.6) - (OX0 - 0.1)
  balustrade([OX0 - cD + 0.9, by], [BXL - 0.7, by], EC, 1.0, [0.6, 4.3, 7.9, 9.0, 10.15, 11.25], ['spire', 'ball', 'none', 'none', 'none', 'none'])
  { const a = BXR + 0.7, L = OX1 + cD - 0.9 - a; balustrade([a, by], [a + L, by], EC, 1.0, [L - 0.6, L - 4.3, L - 7.9, L - 9.0, L - 10.15, L - 11.25], ['spire', 'ball', 'none', 'none', 'none', 'none']) }
  balustrade([OX0 - cD + 0.1, YN - 0.75], [OX0 - cD + 0.1, YF - cD + 0.8], EC, 1.0, [1.3, 3.7, 6.4, 9.1, 11.75, 14.0], ['ball', 'spire', 'ball', 'spire', 'ball', 'spire'])
  balustrade([OX1 + cD - 0.1, YF - cD + 0.8], [OX1 + cD - 0.1, YN - 0.2], EC, 1.0, [1.3, 4.0, 6.7, 9.4, 12.1, 14.6], ['spire', 'ball', 'spire', 'ball', 'spire', 'ball'])
  balustrade([BXL - 0.6, BY - 0.6], [BXR + 0.6, BY - 0.6], BC2, 1.08, [0.3, 4.6, 8.4, 12.7], ['none', 'ball', 'ball', 'none'], 0.32, 0.68)
  balustrade([BXL - 0.6, YF - cD], [BXL - 0.6, BY - 0.28], BC2, 1.08, [], [], 0.32, 0.68)
  balustrade([BXR + 0.6, BY - 0.28], [BXR + 0.6, YF - cD], BC2, 1.08, [], [], 0.32, 0.68)
  for (const g of [-1, 1]) figure(stone, XC + g * 6.2, BY - 0.42, BC2 + 1.08, 1.95, [0, -1], g < 0 ? 1 : 0)
  // round corner turrets carrying a warrior
  function bartizan(x: number, y: number, dir: XY) {
    const n = detail ? 8 : 5
    lathe(stone, x, y, detail
      ? [[0, 12.4], [0.42, 13.3], [0.66, 14.3], [0.66, 14.95], [1.0, 15.7], [1.0, EC]]
      : [[0, 12.4], [0.65, 14.6], [1.0, EC], [1.0, EC + 1.0]], n)
    if (detail) {
      for (let i = 0; i < 5; i++) { const a = (2 * Math.PI * i) / 5; lathe(stone, x + 0.78 * Math.cos(a), y + 0.78 * Math.sin(a), [[0.13, EC], [0.08, EC + 0.85]], 4, { top: false }) }
      lathe(stone, x, y, [[0.92, EC + 0.85], [0.92, EC + 1.0]], 8, { bottom: true })
      lathe(stone, x, y, [[0.3, EC], [0.3, EC + 0.85]], 6)
    }
    figure(stone, x, y, EC + 1.0, 2.35, dir, 1)
  }
  bartizan(OX0 - 0.45, YF - 0.45, [-0.7, -0.7]); bartizan(OX1 + 0.45, YF - 0.45, [0.7, -0.7]); bartizan(OX1 + 0.45, YN + 0.05, [0.7, 0.7])

  // --- main roof: steep hip, brown copper, green cresting
  const RZ = 28.5, RY = -27.8, RX0 = XC - 13.15, RX1 = XC + 13.15, rf = YF + 0.55, rn = YN - 0.05
  const e0: V3 = [OX0 + 0.15, rf, EC], e1: V3 = [OX1 - 0.15, rf, EC], e2: V3 = [OX1 - 0.15, rn, EC], e3: V3 = [OX0 + 0.15, rn, EC], rA: V3 = [RX0, RY, RZ], rB: V3 = [RX1, RY, RZ]
  poly(roof, [e0, e1, rB, rA], [0, -1, 0.5]); poly(roof, [e2, e3, rA, rB], [0, 1, 0.5])
  poly(roof, [e3, e0, rA], [-1, 0, 0.5]); poly(roof, [e1, e2, rB], [1, 0, 0.5])
  const roofZ = (y: number) => EC + ((y - rf) / (RY - rf)) * (RZ - EC)
  for (const [a, b] of [[rA, rB], [e0, rA], [e3, rA], [e1, rB], [e2, rB]] as [V3, V3][]) {
    limb(green, [a[0], a[1], a[2] + 0.02], [b[0], b[1], b[2] + 0.02], detail ? 0.13 : 0.24, detail ? 0.13 : 0.24, 4)
    if (detail) { // leaf cresting
      const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / 0.85), h = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / h, (b[1] - a[1]) / h]
      for (let i = 0; i < n; i++) {
        const k = (i + 0.5) / n, p: V3 = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], u = 0.2
        const dz = ((b[2] - a[2]) / h) * u, L: V3 = [p[0] - t[0] * u, p[1] - t[1] * u, p[2] + 0.08 - dz], R: V3 = [p[0] + t[0] * u, p[1] + t[1] * u, p[2] + 0.08 + dz], ap: V3 = [p[0], p[1], p[2] + 0.55]
        poly(green, [L, R, ap], [t[1], -t[0], 0]); poly(green, [L, R, ap], [-t[1], t[0], 0])
      }
    }
  }
  for (const [r, g] of [[rA, -1], [rB, 1]] as [V3, number][]) {
    lathe(roof, r[0], r[1], detail ? [[0.3, RZ - 0.1], [0.12, RZ + 1.0], [0.07, RZ + 2.0]] : [[0.25, RZ - 0.1], [0.08, RZ + 2.0]], detail ? 6 : 4)
    lathe(green, r[0], r[1], detail ? [[0.07, RZ + 2.0], [0.24, RZ + 2.25], [0.24, RZ + 2.4], [0.05, RZ + 2.65], [0.05, RZ + 4.6], [0, RZ + 4.75]] : [[0.1, RZ + 1.9], [0.26, RZ + 2.3], [0, RZ + 4.7]], detail ? 7 : 4)
    const F = face([r[0], r[1]], [r[0] + g * 1.4, r[1] - 0.6]) // weather vane
    if (!detail) plate(green, F, [[0, RZ + 3.45], [1.3, RZ + 3.3], [1.3, RZ + 4.0]], -0.03, 0.03, true)
    else plate(green, F, [[-0.55, RZ + 3.65], [0, RZ + 3.55], [0.9, RZ + 3.45], [1.35, RZ + 3.25], [1.2, RZ + 3.7], [1.35, RZ + 4.1], [0.9, RZ + 3.95], [0, RZ + 3.85]], -0.03, 0.03, true)
  }

  // --- the great gable
  /** One storey of a gable: wall plate with paired columns and windows, an entablature over it. */
  const GY = -37.1, FG = face([XC - 10, GY], [XC + 10, GY]), g0 = 10, GT = 0.55
  function tier(F: Face, c: number, half: number, h0: number, h1: number, he: number, over: number, cols: number[], wins: [number, number, number, number][], oval: number[] = []) {
    const op: Open[] = wins.map(([d, w, a, b]: [number, number, number, number]): Open => ({ s: c + d, w, h0: a, h1: b, lights: 2, fr: 0, dep: 0.2 }))
    if (!detail) { // one block with a red band, under a bold cornice
      const top = he - 0.2
      wall(stone, F, rect(c - half, c + half, h0, top), op)
      fbox(stone, F, c - half, c + half, h0, top, -GT, 0, 'ftb')
      flat(brick, F, rect(c - half + 0.05, c + half - 0.05, h1 + 0.12, top - 0.08), 0.06)
      fbox(stone, F, c - half - over, c + half + over, top, he, -GT - 0.05, 0.3, '')
      for (const d of oval) flat(win, F, rect(c + d - 0.25, c + d + 0.25, h0 + 0.4, h1 - 0.35), 0.06)
      return
    }
    wall(stone, F, rect(c - half, c + half, h0, h1), op)
    // sides and back
    fbox(stone, F, c - half, c + half, h0, h1, -GT, 0, 'ftb')
    // entablature: red frieze between two mouldings
    const fz = h1 + (he - h1) * 0.2, fc = he - (he - h1) * 0.22
    fbox(stone, F, c - half - 0.04, c + half + 0.04, h1, fz, -GT - 0.04, 0.16, '')
    fbox(brick, F, c - half, c + half, fz, fc, -GT, 0.08, 'tb')
    fbox(stone, F, c - half - over, c + half + over, fc, he, -GT - 0.05, 0.3, '')
    if (detail) {
      relief(F, c - half + 0.1, c + half - 0.1, fz, fc, 0.08, 0.92)
      for (const d of cols) {
        for (const g of [-0.14, 0.14]) { const p = F.P(c + d + g, 0, 0.12); lathe(stone, p[0], p[1], [[0.1, h0], [0.08, h1]], 5, { top: false }) }
        fbox(green, F, c + d - 0.13, c + d + 0.13, fz, fc, 0.08, 0.24, 'ktb')
      }
      for (const d of oval) { const o: Open = { s: c + d, w: 0.5, h0: h0 + 0.42, h1: h1 - 0.35 }; const ring: XY[] = Array.from({ length: 10 }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * i) / 10; return [o.s + 0.26 * Math.cos(a), (o.h0 + o.h1) / 2 + 0.36 * Math.sin(a)] }); flat(win, F, ring, 0.08); ringOval(F, o.s, (o.h0 + o.h1) / 2, 0.3, 0.4) ; for (const [a, b] of [[-0.5, 0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]]) bar(brick, F, [o.s + a * 0.75, (o.h0 + o.h1) / 2 + b * 0.75], [o.s + a * 1.15, (o.h0 + o.h1) / 2 + b * 1.25], 0.16, 0, 0.08) }
    }
  }
  function ringOval(F: Face, s: number, h: number, a: number, b: number) {
    for (let i = 0; i < 10; i++) { const t = (2 * Math.PI * i) / 10, u = (2 * Math.PI * (i + 1)) / 10; bar(stone, F, [s + a * Math.cos(t), h + b * Math.sin(t)], [s + a * Math.cos(u), h + b * Math.sin(u)], 0.12, 0, 0.13, true) }
  }
  const gw = (h0: number, h1: number, ds: number[]): [number, number, number, number][] => ds.map((d: number): [number, number, number, number] => [d, 1.16, h0, h1])
  tier(FG, g0, 4.02, EC - 0.1, 19.15, 19.9, 0.28, [-3.72, -1.86, 0, 1.86, 3.72], gw(17.0, 18.9, [-2.79, -0.93, 0.93, 2.79]))
  tier(FG, g0, 4.02, 19.9, 21.45, 22.15, 0.12, [-3.72, -1.86, 0, 1.86, 3.72], gw(20.0, 21.3, [-0.93, 0.93]), [-2.79, 2.79])
  tier(FG, g0, 2.16, 22.15, 23.85, 24.55, 0.22, [-1.86, 0, 1.86], gw(22.3, 23.68, [-0.93, 0.93]))
  tier(FG, g0, 0.95, 24.55, 25.95, 26.5, 0.22, [-0.8, 0.8], [])
  tier(FG, g0, 0.52, 26.5, 27.7, 28.05, 0.12, [-0.37, 0.37], [])
  { // arms, cartouche, segmental top
    if (detail) { limb(stone, FG.P(g0, 25.3, 0), FG.P(g0, 25.3, 0.18), 0.42, 0.3, 8); for (const g of [-1, 1]) limb(stone, FG.P(g0 + g * 0.45, 24.8, 0.1), FG.P(g0 + g * 0.32, 25.75, 0.12), 0.14, 0.1, 5); limb(green, FG.P(g0, 27.1, 0), FG.P(g0, 27.1, 0.12), 0.26, 0.18, 7) }
    const n = detail ? 8 : 4, pts: XY[] = [[g0 - 0.82, 28.05], [g0 + 0.82, 28.05]]
    for (let i = 0; i <= n; i++) pts.push([g0 + 0.82 * Math.cos((Math.PI * i) / n), 28.13 + 0.48 * Math.sin((Math.PI * i) / n)])
    plate(stone, FG, pts, -GT, 0.34, true)
  }
  const gy = GY + 0.05
  figure(stone, XC, gy, 28.58, 1.5, [0, -1], 1)
  if (detail) { const F = face([XC - 0.36, gy - 0.1], [XC + 1, gy - 0.1]); limb(stone, F.P(0, 28.6), F.P(0, 31.2), detail ? 0.03 : 0.05, detail ? 0.025 : 0.04, 4); plate(stone, F, [[0.02, 30.55], [0.7, 30.6], [0.7, 31.05], [0.02, 31.1]], -0.025, 0.025, true) }
  for (const g of [-1, 1]) {
    scroll(stone, FG, g0 + g * 2.16, g0 + g * 3.95, 22.15, 23.95, -0.35, 0, true)
    scroll(stone, FG, g0 + g * 0.95, g0 + g * 2.1, 24.55, 25.85, -0.35, 0)
    if (detail) scroll(stone, FG, g0 + g * 0.52, g0 + g * 0.95, 26.5, 27.5, -0.35, 0)
    // flying scroll down to the balustrade
    const q: XY[] = detail
      ? [[4.02, 17.9], [4.35, 18.0], [4.75, 17.95], [5.2, 17.65], [5.45, 17.2], [5.62, 17.2], [5.62, 17.6], [5.25, 18.1], [4.75, 18.35], [4.4, 18.5], [4.25, 18.9], [4.02, 19.1]]
      : [[4.02, 17.9], [5.0, 17.75], [5.45, 17.2], [5.62, 17.2], [5.0, 18.3], [4.02, 19.0]]
    plate(stone, FG, q.map(([s, h]: XY): XY => [g0 + g * s, h]), -0.3, 0, true)
    fbox(stone, FG, g0 + g * 5.54 - 0.12, g0 + g * 5.54 + 0.12, BC2 - 0.02, 17.21, -0.3, 0, '')
    if (detail) figure(stone, XC + g * 3.62, gy, 22.15, 1.25); if (detail) figure(stone, XC + g * 1.98, gy, 24.55, 1.35)
    obelisk(XC + g * 4.16, gy - 0.05, 19.9, 1.75); if (detail) obelisk(XC + g * 2.95, gy - 0.03, 22.95, 1.3, 0.28); obelisk(XC + g * 0.98, gy - 0.05, 26.5, 1.5, 0.3)
    if (detail) ballFinial(XC + g * 4.95, gy + 0.05, 18.25, 0.85, 0.15)
  }
  // roof behind the great gable
  {
    const F = face([XC - 5, GY + GT - 0.1], [XC + 5, GY + GT - 0.1])
    gablet(roof, roof, F, 5, 4.0, 17.4, 24.1, 0, -(RY - GY))
    for (const g of [-1, 1]) { const f = g < 0 ? face([XC - 3.95, YF + 4], [XC - 3.95, GY + GT]) : face([XC + 3.95, GY + GT], [XC + 3.95, YF + 4]); flat(roof, f, rect(0, f.L, EC, 17.5), 0) }
  }

  // --- the two side gables
  const SY = YF - 0.3, FY = face([XC - 20, SY], [XC + 20, SY])
  for (const g of [-1, 1]) {
    const c = 20 + g * 11.0, x = XC + g * 11.0
    const op = (d: number): [number, number, number, number] => [d, 0.78, 17.15, 18.2]
    tier(FY, c, 2.05, EC - 0.02, 18.35, 19.5, 0.22, [], [op(-1.18), op(0), op(1.18)])
    if (detail) for (const d of [-1.77, -0.59, 0.59, 1.77]) { fbox(stone, FY, c + d - 0.14, c + d + 0.14, 16.9, 18.35, 0, 0.14, 'kt'); flat(green, FY, rect(c + d - 0.08, c + d + 0.08, 17.2, 17.8), 0.2) }
    tier(FY, c, 1.2, 19.5, 20.05, 20.5, 0.18, detail ? [-1.0, 1.0] : [], [])
    tier(FY, c, 0.55, 20.5, 22.0, 22.4, 0.16, detail ? [-0.4, 0.4] : [], [])
    if (detail) { limb(green, FY.P(c, 21.3, 0), FY.P(c, 21.3, 0.13), 0.28, 0.2, 6); fbox(green, FY, c - 0.45, c + 0.45, 19.68, 19.92, 0, 0.12) }
    for (const k of [-1, 1]) {
      scroll(stone, FY, c + k * 2.05, c + k * 3.0, 16.75, 19.0, -0.35, 0, true)
      if (detail) scroll(stone, FY, c + k * 1.2, c + k * 1.95, 19.5, 20.7, -0.35, 0)
      if (detail) scroll(stone, FY, c + k * 0.55, c + k * 1.15, 20.5, 21.7, -0.35, 0)
      obelisk(x + k * 2.0, SY + 0.1, 19.5, 1.4, 0.3); obelisk(x + k * (detail ? 0.6 : 0.5), SY + 0.1, 22.4, 1.1, 0.24)
      if (detail) obelisk(x + k * 1.25, SY + 0.1, 20.5, 1.1, 0.24)
    }
    figure(stone, x, SY + 0.1, 22.4, 1.5)
    const F = face([x - 5, SY + GT - 0.1], [x + 5, SY + GT - 0.1])
    gablet(roof, roof, F, 5, 2.15, 17.8, 20.5, 0, -5)
    for (const k of [-1, 1]) { const f = k < 0 ? face([x - 2.1, YF + 3], [x - 2.1, SY + GT]) : face([x + 2.1, SY + GT], [x + 2.1, YF + 3]); flat(roof, f, rect(0, f.L, EC, 17.85), 0) }
  }

  // --- the end walls: three Gothic windows, four sages, the portal
  function endWall(F: Face, c: number, west: boolean, gd: number) {
    const op: Open[] = []
    op.push({ s: c, w: 2.1, h0: 8.05, h1: 13.95, head: 'point', hs: 11.95, lights: 3, tracery: true, fr: 0, trans: [10.0], plain: true })
    for (const g of [-1, 1]) op.push({ s: c + g * 4.05, w: 1.6, h0: 8.05, h1: 13.1, head: 'point', hs: 11.75, lights: 2, tracery: true, fr: 0, trans: [10.0], plain: true })
    for (const g of [-1, 1]) op.push({ s: c + g * 4.2, w: 2.35, h0: 3.05, h1: 6.35, lights: 4, fr: 0.16 })
    const door: Open = { s: c, w: 2.1, h0: 1.7, h1: 5.4, head: 'point', hs: 3.7, glass: 'door', fr: detail ? 0 : 0.55, dep: 0.9 }
    op.push(door)
    if (west) op.push({ s: c + 4.2, w: 2.0, h0: 0.75, h1: 2.75, glass: 'door', fr: 0.2, plain: true, lights: 2 })
    wall(brick, F, rect(0, F.L, 0, 14.7), op)
    for (const g of [-1, 1]) hood(F, c + g * 4.2, 3.0, 6.55, 0.5, false, 0.26)
    for (const d of [-6.05, -2.15, 2.15, 6.05]) wallStatue(F, c + d, 8.65)
    if (detail) {
      for (const o of op.slice(0, 3)) { surround(brick, F, o, 0.4, 0.14) }
      // sill string, dropped either side of the portal
      for (const g of [-1, 1]) fbox(stone, F, c + g * 4.05 - 1.35, c + g * 4.05 + 1.35, 7.78, 7.98, 0, 0.26)
      fbox(stone, F, c - 2.68, c + 2.68, 7.62, 7.82, 0, 0.3)
      // portal: dark red field, three orders of mouldings, jamb shafts, iron-bound leaves
      fbox(brick, F, c - 2.55, c + 2.55, 7.3, 7.62, 0, 0.18, 'kt')
      surround(stone, F, door, 0.18, 0.1); surround(stone, F, { ...door, w: 3.9, h1: 6.7 }, 0.22, 0.24)
      for (const g of [-1, 1]) for (const [a, r] of [[1.62, 0.09], [1.85, 0.07]]) { const p = F.P(c + g * a, 0, 0.08); lathe(stone, p[0], p[1], [[r + 0.03, 1.7], [r, 3.5], [r + 0.06, 3.72]], 5) }
      for (let i = 0; i < 7; i++) { const a = (Math.PI * (i + 1)) / 8, q = F.P(c + 1.72 * Math.cos(a), 3.72 + 2.35 * Math.sin(a), 0), e = F.P(c + 1.72 * Math.cos(a), 3.72 + 2.35 * Math.sin(a), 0.12); limb(stone, q, e, 0.16, 0.08, 3) }
      fbox(stone, F, c - 0.05, c + 0.05, 1.7, 5.2, -0.9, -0.82, 'ktb')
      for (const h of [2.2, 3.1, 4.0]) for (const g of [-1, 1]) flat(win, F, rect(c + g * 0.55 - 0.42, c + g * 0.55 + 0.42, h - 0.05, h + 0.05), -0.83)
    }
    // steps
    const n = detail ? 5 : 2, W = 2.6
    for (let i = 0; i < n; i++) { const z = 1.7 - ((1.7 - gd) * i) / n; fbox(stone, F, c - W, c + W, 0, z, 0, 1.0 + i * (detail ? 0.33 : 0.8), 'kb') }
    if (west && detail) plate(stone, F, [[c - 7.8, 0], [c - W, 0], [c - W, 1.7], [c - 7.8, 1.0]], 0.0, 0.9) // the ramp
  }
  endWall(FW, YN - WC, true, 0.8)
  endWall(FE, EE - YF, false, 1.0)
  // the mounted heralds before the east portal
  if (detail) for (const y of [EE - 4.1, EE + 4.1]) {
    const x = OX1 + 1.75, z0 = 2.05
    box(stone, x - 1.15, x + 1.15, y - 0.5, y + 0.5, 0, 1.8, 'b'); box(stone, x - 1.25, x + 1.25, y - 0.6, y + 0.6, 1.8, z0, '')
    const p = (a: number, b: number, c: number): V3 => [x + a, y + b, z0 + c]
    limb(green, p(-0.7, 0, 1.12), p(0.62, 0, 1.18), 0.33, 0.34); limb(green, p(0.5, 0, 1.25), p(1.0, 0, 1.85), 0.26, 0.17); limb(green, p(0.88, 0, 1.92), p(1.3, 0, 1.6), 0.15, 0.09)
    for (const [a, b, k] of [[-0.62, 0.17, -0.1], [-0.62, -0.17, 0.12], [0.55, 0.17, 0.05], [0.55, -0.17, 0.0]]) limb(green, p(a, b, 0.95), p(a + k, b, -0.02), 0.13, 0.08)
    limb(green, p(-0.1, 0, 1.4), p(-0.08, 0, 2.2), 0.2, 0.26); limb(green, p(-0.06, 0, 2.2), p(-0.04, 0, 2.62), 0.14, 0.13)
    if (detail) {
      limb(green, p(-0.85, 0, 1.25), p(-1.1, 0, 0.5), 0.12, 0.04); for (const g of [-1, 1]) { limb(green, p(-0.05, g * 0.3, 1.45), p(0.25, g * 0.38, 0.9), 0.13, 0.1, 5); limb(green, p(0.25, g * 0.38, 0.95), p(0.18, g * 0.38, 0.4), 0.1, 0.08, 5); limb(green, p(-0.06, g * 0.28, 2.1), p(0.3, g * 0.34, 1.75), 0.09, 0.07, 4) }
      limb(green, p(0.3, -0.34, 0.95), p(0.26, -0.34, 3.6), 0.035, 0.025, 4); lathe(green, x - 0.04, y, [[0.17, z0 + 2.55], [0.13, z0 + 2.72], [0, z0 + 2.95]], 6)
    }
  }

  poly(brick, [[OX0, YN, 0], [OX0 + 1.6, YN, 0], [OX0 + 1.6, YN, 15.98], [OX0, YN, 15.98]], [0, 1, 0])
  // --- the lean-to annex and its corbelled turret
  const AN = -14.85
  {
    const F = face([OX0 + 0.05, AN], [OX0 + 0.05, YN]), up = 10.7, zb = 15.9
    const op: Open[] = []
    for (const s of [1.35, 3.72]) { op.push({ s, w: 1.5, h0: 3.55, h1: 6.85, lights: 2, fr: 0.12 }); op.push({ s, w: 1.45, h0: 8.0, h1: 10.3, lights: 2, fr: 0.1 }) }
    op.push({ s: 4.1, w: 1.25, h0: 11.75, h1: 12.95, lights: 2, fr: 0.1 })
    wall(brick, F, [[0, 0], [F.L, 0], [F.L, zb], [0, up]], op)
    if (detail) for (const s of [1.35, 3.72]) { surround(stone, F, { s, w: 1.1, h0: 7.0, h1: 7.55, head: 'round', hs: 7.0 }, 0.28, 0.16); fbox(stone, F, s - 0.9, s + 0.9, 6.97, 7.1, 0, 0.2) }
    const FN = face([-15.2, AN], [OX0 + 0.05, AN]), on: Open[] = []
    for (let i = 0; i < 5; i++) { const s = 1.6 + i * 2.65; on.push({ s, w: 1.7, h0: 3.4, h1: 6.3, lights: 3, fr: 0.12 }); on.push({ s, w: 1.6, h0: 8.2, h1: 9.9, lights: 3, fr: 0.1 }) }
    flat(brick, FN, rect(0, FN.L, 0, up), 0)
    for (const o of on) { flat(stone, FN, shape(o, 0.14), 0.06); flat(win, FN, shape(o), 0.12); if (detail) for (const k of [-1, 1]) flat(stone, FN, rect(o.s + (k * o.w) / 6 - 0.05, o.s + (k * o.w) / 6 + 0.05, o.h0, o.h1), 0.18) }
    fbox(stone, FN, 0, FN.L + 0.12, up - 0.12, up, 0, 0.14)
    const [rx, ry, r0, r1] = detail ? [OX0 - 0.1, AN + 0.2, up + 0.02, zb + 0.16] : [OX0 + 0.05, AN, up, zb]
    poly(roof, [[rx, ry, r0], [-15.3, ry, r0], [-15.3, YN, r1], [rx, YN, r1]], [0, 1, 1])
    if (detail) plate(stone, F, [[-0.2, up - 0.14], [F.L, zb], [F.L, zb + 0.24], [-0.2, up + 0.1]], 0, 0.16) // verge
    // turret
    const x = OX0 - 0.3, y = YN - 0.35, n = detail ? 8 : 6
    lathe(stone, x, y, detail ? [[0.1, 8.7], [0.3, 9.1], [0.35, 10.1], [0.7, 10.6], [1.0, 10.85], [1.0, 11.05]] : [[0, 8.7], [1.0, 11.05]], n)
    lathe(brick, x, y, [[0.86, 11.05], [0.86, 17.0]], n, { top: false })
    if (detail) for (const h of [13.9, 16.7]) lathe(h > 15 ? stone : brick, x, y, [[0.86, h], [0.95, h + 0.1], [0.95, h + 0.2], [0.86, h + 0.24]], n)
    if (detail) lathe(stone, x, y, [[0.86, 17.0], [1.05, 17.12], [1.05, 17.25]], n)
    lathe(green, x, y, detail ? [[1.0, 17.25], [0.98, 17.6], [0.82, 18.05], [0.5, 18.45], [0.16, 18.75], [0.08, 19.15], [0.16, 19.3], [0.1, 19.45], [0.03, 19.6], [0.0, 20.4]] : [[0.86, 17.0], [1.05, 17.3], [0, 19.4]], n)
  }

  // ===== THE NEW TOWN HALL =======================================================
  const EV = 15.35, WX = -15.35
  const SE: XY = [32.9, -14.2], NE: XY = [34.0, 26.1], NW: XY = [-6.75, 26.65], SW: XY = [10.2, -13.4]
  const gE = 1.0, PL = 2.6 // street in front, plinth top
  const FEa = face(SE, NE), FNo = face(NE, NW), FSo = face(SW, SE)
  /** One window axis: n lights of width lw in rows, tied together by stone piers and bands. */
  const ROWS: [number, number][] = [[2.65, 5.75], [7.5, 10.4], [12.3, 14.5]]
  type Axis = { s: number; n: number; lw: number; rows: [number, number][]; open: Open[] }
  function axis(F: Face, s: number, n: number, lw = 1.08, rows = ROWS): Axis {
    const W = n * lw + (n - 1) * 0.24, open: Open[] = []
    for (const [h0, h1] of rows) {
      if (detail) for (let i = 0; i < n; i++) open.push({ s: s - W / 2 + lw / 2 + i * (lw + 0.24), w: lw, h0, h1, lights: 2, trans: [h1 - 0.32 * (h1 - h0)], fr: 0, dep: 0.26 })
      else open.push({ s, w: W, h0, h1, low: false })
    }
    return { s, n, lw, rows, open }
  }
  function dress(F: Face, a: Axis) {
    const W = a.n * a.lw + (a.n - 1) * 0.24, lo = a.rows[0][0], hi = a.rows[a.rows.length - 1][1]
    if (!detail) {
      flat(stone, F, rect(a.s - W / 2 - 0.28, a.s + W / 2 + 0.28, lo - 0.15, hi + 0.12), 0.06)
      for (const [h0, h1] of a.rows) flat(win, F, rect(a.s - W / 2, a.s + W / 2, h0, h1), 0.12)
      return
    }
    for (let i = 0; i <= a.n; i++) {
      const c = i === 0 ? a.s - W / 2 - 0.12 : i === a.n ? a.s + W / 2 + 0.12 : a.s - W / 2 + i * (a.lw + 0.24) - 0.12
      fbox(stone, F, c - 0.12, c + 0.12, lo - 0.1, hi + 0.02, 0, 0.12, 'ktb')
      for (const [h0, h1] of a.rows) { // caryatid shafts reduced to a swelling pier
        flat(stone, F, rect(c - 0.07, c + 0.07, h0 + (h1 - h0) * 0.5, h1 - 0.05), 0.18)
      }
    }
    a.rows.forEach(([h0, h1]: [number, number], r: number) => {
      fbox(stone, F, a.s - W / 2 - 0.34, a.s + W / 2 + 0.34, h0 - 0.18, h0, 0, 0.2)
      if (r < a.rows.length - 1) {
        fbox(stone, F, a.s - W / 2 - 0.3, a.s + W / 2 + 0.3, h1, h1 + 0.6, 0, 0.18)
        const m2 = (h1 + 0.64 + a.rows[r + 1][0] - 0.18) / 2
        for (let i = 0; i < a.n; i++) { const c = a.s - W / 2 + a.lw / 2 + i * (a.lw + 0.24); const e = 0.17, ap = F.P(c, m2, 0.13), q: XY[] = [[c - e, m2], [c, m2 - e], [c + e, m2], [c, m2 + e]]; q.forEach((p: XY, k: number) => { const t = q[(k + 1) % 4], u = p[0] + t[0] - 2 * c; poly(stone, [F.P(p[0], p[1], 0), F.P(t[0], t[1], 0), ap], [F.N[0] + F.t[0] * u * 9, F.N[1] + F.t[1] * u * 9, (p[1] + t[1] - 2 * m2) * 9]) }) }
      }
    })
  }
  /** Limestone quoins up a corner, on the face from s going `g` inwards. */
  function quoins(F: Face, s: number, g: number, z0: number, z1: number) {
    if (!detail) { const a = s + g * 0.8; fbox(stone, F, Math.min(s, a), Math.max(s, a), z0, z1, 0, 0.06, g > 0 ? 'ktbr' : 'ktbl'); return }
    const n = Math.round((z1 - z0) / 1.1)
    for (let i = 0; i < n; i++) { const w = i % 2 ? 0.55 : 1.0, a = s + g * w; flat(stone, F, rect(Math.min(s, a), Math.max(s, a), z0 + ((z1 - z0) * i) / n, z0 + ((z1 - z0) * (i + 1)) / n), 0.06) }
  }
  /** Limestone plinth and the frieze and gutter under the eaves. */
  function base(F: Face, s0 = 0, s1 = F.L, top = PL) { fbox(stone, F, s0, s1, 0, top, 0, 0.1, 'kb') }
  function eaves(F: Face, s0 = 0, s1 = F.L, e0a = 0.5, e1a = 0.5) {
    fbox(stone, F, s0, s1, 14.68, 15.12, 0, 0.1, 'kt')
    fbox(green, F, s0 - e0a, s1 + e1a, 15.12, EV, 0, 0.5)
  }
  /** A stone-fronted dormer with a pediment and a copper roof. */
  function dormer(F: Face, s: number, back: number) {
    const d1 = -0.1, h = 1.08
    if (!detail) { // a plain stone-faced block
      fbox(green, F, s - h, s + h, EV - 0.05, 17.25, back, d1, 'kftb')
      flat(stone, F, rect(s - h, s + h, EV - 0.05, 17.25), d1); flat(win, F, rect(s - 0.45, s + 0.45, 15.85, 16.95), d1 + 0.06)
      gablet(green, stone, F, s, h + 0.2, 17.25, 18.5, d1 + 0.2, back)
      return
    }
    fbox(green, F, s - 0.95, s + 0.95, EV - 0.02, 17.25, back, d1 - 0.12, 'kftb')
    wall(stone, shift(F, d1), rect(s - h, s + h, EV - 0.05, 17.25), [{ s, w: 0.86, h0: 15.85, h1: 16.95, lights: 2, fr: 0, dep: 0.16 }])
    fbox(stone, F, s - h, s + h, EV - 0.05, 17.25, d1 - 0.2, d1, 'ftb')
    for (const g of [-1, 1]) flat(stone, F, rect(s + g * 0.78 - 0.13, s + g * 0.78 + 0.13, 15.4, 17.25), d1 + 0.08)
    fbox(stone, F, s - h - 0.12, s + h + 0.12, 17.25, 17.45, d1 - 0.25, d1 + 0.22, '')
    gablet(green, stone, F, s, h + 0.2, 17.42, 18.5, d1 + 0.2, back)
  }
  /** A small louvred copper dormer high on a slope: front foot at depth d, height z. */
  function vent(F: Face, s: number, d: number, z: number) {
    if (!detail) return
    fbox(green, F, s - 0.42, s + 0.42, z - 0.3, z + 0.9, d - 1.3, d, 'ktb')
    flat(win, F, rect(s - 0.25, s + 0.25, z + 0.25, z + 0.75), d + 0.06)
    gablet(green, green, F, s, 0.62, z + 0.87, z + 1.5, d + 0.15, d - 1.9)
  }

  // --- Domshof (south-east) front: seven axes, the portal under the second
  {
    const F = FEa, y0 = SE[1], sy = (y: number) => y - y0
    const ax2: Axis[] = [axis(F, sy(-9.0), 1), axis(F, sy(0.27), 2), axis(F, sy(5.0), 2), axis(F, sy(9.66), 2), axis(F, sy(14.3), 2), axis(F, sy(18.85), 1)]
    const pa = axis(F, sy(-4.78), 2, 1.08, [[7.5 + 0.55, 10.4], ROWS[2]])
    const portal: Open = { s: sy(-4.78), w: 3.0, h0: 1.65, h1: 5.6, head: 'round', hs: 4.1, glass: 'none', fr: 0, dep: 2.4 }
    wall(brown, F, rect(0, F.L, 0, 14.9), [...ax2.flatMap((a: Axis) => a.open), ...pa.open, portal])
    ;[...ax2, pa].forEach((a: Axis) => dress(F, a))
    // plinth, broken by the portal
    const c = sy(-4.78)
    base(F, 0, c - 2.05); base(F, c + 2.05, F.L)
    eaves(F); quoins(F, 0, 1, PL, 14.68); quoins(F, F.L, -1, PL, 14.68)
    // portal: deep passage niche with a dark door, surround, entablature, the lions
    { const D = shift(F, -2.4); flat(stone, D, rect(c - 1.6, c + 1.6, 1.5, 5.75), 0); flat(roof, D, shape({ s: c, w: 2.1, h0: 1.65, h1: 4.75, head: 'round', hs: 3.7 }), 0.06) }
    if (detail) {
      surround(stone, F, { ...portal, glass: 'win' }, 0.34, 0.3)
      for (const g of [-1, 1]) { fbox(stone, F, c + g * 1.93 - 0.14, c + g * 1.93 + 0.14, 0, 5.95, 0, 0.3, 'kt'); limb(stone, F.P(c + g * 1.95, 4.15, 0.32), F.P(c + g * 1.95, 4.9, 0.34), 0.2, 0.16, 6) }
      for (let i = 0; i < 11; i++) { const a = (Math.PI * (i + 0.5)) / 11; limb(stone, F.P(c + 1.67 * Math.cos(a), 4.1 + 1.67 * Math.sin(a), 0.3), F.P(c + 1.67 * Math.cos(a), 4.1 + 1.67 * Math.sin(a), 0.42), 0.17, 0.1, 4) }
    } else { flat(stone, F, [[c - 2.05, 0], [c - 1.5, 0], [c - 1.5, 5.95], [c - 2.05, 5.95]], 0.12); flat(stone, F, [[c + 1.5, 0], [c + 2.05, 0], [c + 2.05, 5.95], [c + 1.5, 5.95]], 0.12) }
    fbox(stone, F, c - 2.15, c + 2.15, 5.95, 6.45, 0, 0.3); fbox(stone, F, c - 2.3, c + 2.3, 6.45, 6.62, 0, 0.5)
    if (detail) {
      limb(stone, F.P(c, 7.15, 0.05), F.P(c, 7.15, 0.4), 0.55, 0.4, 8); ballFinial(...(F.P(c, 0, 0.2).slice(0, 2) as XY), 7.6, 0.45, 0.2)
      for (const g of [-1, 1]) { limb(stone, F.P(c + g * 0.6, 7.05, 0.25), F.P(c + g * 1.65, 6.85, 0.25), 0.2, 0.22, 6); limb(stone, F.P(c + g * 0.6, 7.05, 0.28), F.P(c + g * 0.5, 7.5, 0.3), 0.19, 0.16, 6); limb(stone, F.P(c + g * 0.75, 6.95, 0.32), F.P(c + g * 0.62, 6.62, 0.36), 0.09, 0.08, 4); limb(stone, F.P(c + g * 1.65, 6.9, 0.2), F.P(c + g * 1.95, 7.25, 0.2), 0.06, 0.05, 4) }
    } else plate(stone, F, [[c - 1.9, 6.62], [c + 1.9, 6.62], [c, 7.8]], 0, 0.3)
    for (let i = 0; i < (detail ? 2 : 1); i++) fbox(stone, F, c - 1.8, c + 1.8, 0, 1.65 - i * 0.16, -2.4, 0.35 + i * 0.35, 'kb')
    if (detail) { fbox(green, F, sy(-11.6) - 0.5, sy(-11.6) + 0.5, 2.9, 4.9, 0, 0.1); fbox(stone, F, sy(-11.6) - 0.62, sy(-11.6) + 0.62, 4.9, 5.08, 0, 0.2) }
    for (const y of [-7.05, -3.1, 0.94, 4.97, 8.96, 12.9, 16.85]) dormer(F, sy(y), -3.4)
    for (const y of [-3.9, -0.2, 3.3, 8.6, 12.0, 15.6]) vent(F, sy(y), -4.1, 19.85)
  }

  // --- north-east front with the great bay
  {
    const F = FNo, X = (x: number) => NE[0] - x
    const three = axis(F, X(29.0), 3, 1.1), ds = [12.0, 7.7, 3.4].map((x: number) => axis(F, X(x), 2, 1.02))
    ds[2] = axis(F, X(3.4), 2, 1.02, ROWS.slice(1)); const last = axis(F, X(-3.6), 2, 1.02, ROWS.slice(1))
    const low: Open[] = [{ s: X(3.4), w: 1.5, h0: 2.65, h1: 5.8, head: 'round', lights: 2, fr: 0.2, trans: [5.05] }, { s: X(-3.6), w: 2.0, h0: 3.7, h1: 5.9, head: 'round', lights: 2, fr: 0.22, trans: [4.9], plain: true }]
    const doors: Open[] = [{ s: X(-0.35), w: 1.75, h0: 1.25, h1: 3.9, glass: 'door', fr: 0.24, plain: true, lights: 2 }, { s: X(-0.35), w: 1.1, h0: 4.35, h1: 5.4, lights: 2, fr: 0.18 }, { s: X(-3.1), w: 0.95, h0: 1.25, h1: 3.2, glass: 'door', fr: 0.14, plain: true }]
    const all = [three, ...ds, last]
    wall(brown, F, rect(0, F.L, 0, 14.9), [...all.flatMap((a: Axis) => a.open), ...low, ...doors])
    all.forEach((a: Axis) => dress(F, a))
    base(F, 0, X(1.0)); base(F, X(-1.7), X(-2.25)); base(F, X(-4.0), F.L)
    if (detail) { hood(F, X(-0.35), 1.9, 5.6, 0.7, false, 0.25) }
    quoins(F, 0, 1, PL, 14.68); quoins(F, F.L, -1, PL, 14.68)
    const c = X(20.3), hw = 3.62, D = 1.55
    eaves(F, 0, c - hw, 0.5, 0); eaves(F, c + hw, F.L, 0, 0.5)
    for (const x of [28.8, 12.1, 7.8, 3.5, -0.9]) dormer(F, X(x), -3.4)
    for (const x of [26.0, 14.0, 9.9, 5.6]) vent(F, X(x), -4.1, 20.0)
    // the bay: limestone, columns in five axes, three storeys
    const FF = shift(F, D), P = F.P
    const br: [number, number, number][] = [[2.65, 5.8, 4.95], [7.6, 11.0, 10.0], [13.0, 15.3, 14.55]]
    const op: Open[] = []
    for (let i = 0; i < 4; i++) for (const [h0, h1, t] of br) op.push({ s: c - 2.52 + i * 1.68, w: 1.2, h0, h1, lights: 2, trans: [t], fr: 0, dep: 0.3 })
    wall(stone, FF, rect(c - hw, c + hw, 0, 15.5), op)
    fbox(stone, F, c - hw, c + hw, 0, 15.5, 0, D, 'fktb')
    for (const [a, b, e] of !detail ? [[5.95, 6.72, 0.4], [11.15, 11.95, 0.4], [15.45, 16.35, 0.45]] : [[5.95, 6.5, 0.28], [6.5, 6.72, 0.5], [11.15, 11.75, 0.28], [11.75, 11.95, 0.5], [15.45, 16.1, 0.28], [16.1, 16.35, 0.55]] as [number, number, number][]) fbox(stone, F, c - hw - e * 0.6, c + hw + e * 0.6, a, b, 0, D + e, '')
    box2top()
    function box2top() { poly(stone, [P(c - hw, 16.33, -0.6), P(c + hw, 16.33, -0.6), P(c + hw, 16.33, D), P(c - hw, 16.33, D)], [0, 0, 1]) }
    for (let i = 0; i < 5; i++) for (const [h0, h1, ped] of [[2.6, 5.95, 0], [6.72, 11.15, 0.8], [11.95, 15.45, 1.0]] as [number, number, number][]) {
      const p = FF.P(c - 3.36 + i * 1.68, 0, 0.3), r = 0.19
      if (detail) {
        if (ped) fbox(stone, FF, c - 3.36 + i * 1.68 - 0.24, c - 3.36 + i * 1.68 + 0.24, h0, h0 + ped, 0, 0.5, 'kb')
        lathe(stone, p[0], p[1], [[r + 0.03, h0 + ped], [r * 0.82, h1 - 0.35], [r + 0.08, h1]], 5, { bottom: !ped })
      } else if (h0 > 3) fbox(stone, FF, c - 3.36 + i * 1.68 - 0.18, c - 3.36 + i * 1.68 + 0.18, h0, h1, 0, 0.3, 'ktb')
    }
    if (detail) for (let i = 0; i < 4; i++) for (const h of [7.1, 12.5]) limb(stone, FF.P(c - 2.52 + i * 1.68, h, 0), FF.P(c - 2.52 + i * 1.68, h, 0.14), 0.3, 0.2, 4)
    // rounded flanks up to the balconies
    for (const g of [-1, 1]) {
      const n = detail ? 5 : 3, ri: XY[] = []
      for (let i = 0; i <= n; i++) { const a = (Math.PI / 2) * (i / n); ri.push([c + g * (hw + 1.95 * Math.sin(a)), D * 0.97 * Math.cos(a)]) } // from the bay's side round to the wall
      for (let i = 0; i < n; i++) {
        const [u, v] = [ri[i], ri[i + 1]], A = P(u[0], 0, u[1]), B = P(v[0], 0, v[1])
        const f = g > 0 ? face([A[0], A[1]], [B[0], B[1]]) : face([B[0], B[1]], [A[0], A[1]])
        poly(stone, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, 11.95), f.P(0, 11.95)], f.N)
        if (i === Math.floor(n / 2) || (detail && i === Math.floor(n / 2) - 1)) for (const [h0, h1] of [[2.65, 5.8], [7.6, 11.0]]) flat(win, f, rect(detail ? 0.04 : 0.1, f.L - (detail ? 0.04 : 0.1), h0, h1), 0.06)
        for (const [h0, h1, e] of [[5.95, 6.6, 0.2], [11.2, 11.95, 0.2]]) if (detail) fbox(stone, f, -0.05, f.L + 0.05, h0, h1, 0, e, 'klr')
        if (!detail) flat(stone, f, rect(0, f.L, 11.95, 12.9), 0.0), flat(stone, f, rect(0, f.L, 11.95, 12.9), -0.0, -1)
        else { fbox(stone, f, 0, f.L, 12.8, 12.95, -0.2, 0.02, ''); const q = f.P(f.L / 2, 0, -0.09); lathe(stone, q[0], q[1], [[0.12, 12.05], [0.07, 12.8]], 4, { top: false }) }
      }
      poly(stone, [P(c + g * hw, 11.95, 0), ...ri.map(([s, d]: XY) => P(s, 11.95, d))], [0, 0, 1])
    }
    // the aedicule on top
    const z0 = 16.33, FT = shift(F, D - 0.15), ah = 2.05
    wall(stone, FT, rect(c - ah, c + ah, z0, 19.45), [-1, 1].map((g: number): Open => ({ s: c + g * 0.86, w: 1.25, h0: 17.1, h1: 19.2, lights: 2, trans: [18.5], fr: 0, dep: 0.25 })))
    fbox(green, F, c - ah, c + ah, z0, detail ? 19.45 : 19.95, -4.2, D - 0.15, 'fktb')
    if (detail) for (const g of [-1, 1]) for (let i = 0; i < 5; i++) { const f = g < 0 ? face([P(c - ah, 0, -2.6)[0], P(c - ah, 0, -2.6)[1]], [P(c - ah, 0, D - 0.5)[0], P(c - ah, 0, D - 0.5)[1]]) : face([P(c + ah, 0, D - 0.5)[0], P(c + ah, 0, D - 0.5)[1]], [P(c + ah, 0, -2.6)[0], P(c + ah, 0, -2.6)[1]]); fbox(green, f, 0.3, f.L - 0.3, 17.3 + i * 0.38, 17.5 + i * 0.38, 0, 0.09) }
    for (const g of [-1, 0, 1]) { const p = FT.P(c + g * 1.72, 0, 0.24); if (detail) { fbox(stone, FT, c + g * 1.72 - 0.22, c + g * 1.72 + 0.22, z0, z0 + 0.6, 0, 0.44, 'kb'); lathe(stone, p[0], p[1], [[0.18, z0 + 0.6], [0.13, 19.15], [0.22, 19.45]], 7, { top: false }) } else fbox(stone, FT, c + g * 1.72 - 0.15, c + g * 1.72 + 0.15, z0, 19.45, 0, 0.25, 'ktb') }
    fbox(stone, F, c - ah - 0.15, c + ah + 0.15, 19.45, 19.95, -0.3, D + 0.3, '')
    gablet(green, stone, F, c, ah + 0.35, 19.9, 21.35, D + 0.28, -6.4)
    if (detail) { fbox(green, F, c - ah - 0.1, c - ah, 19.45, 19.9, -4.6, -0.3, 'k'); fbox(green, F, c + ah, c + ah + 0.1, 19.45, 19.9, -4.6, -0.3, 'k'); limb(stone, F.P(c, 20.45, D + 0.28), F.P(c, 20.45, D + 0.4), 0.34, 0.24, 8) }
    for (const g of [-1, 1]) {
      scroll(stone, FT, c + g * ah, c + g * 3.35, z0, 18.3, -0.3, 0)
      const q = FT.P(c + g * 3.42, 0, -0.1); fbox(stone, FT, c + g * 3.42 - 0.25, c + g * 3.42 + 0.25, z0, 17.35, -0.35, 0.15, 'b'); figure(stone, q[0], q[1], 17.35, 1.6, [F.N[0], F.N[1]])
    }
    { // armillary sphere
      const q = F.P(c, 0, D), z = 22.75; lathe(stone, q[0], q[1], detail ? [[0.24, 21.2], [0.2, 21.6], [0.26, 21.75], [0.12, 22.05], [0.08, 22.25]] : [[0.24, 21.2], [0.1, 22.3]], detail ? 6 : 4)
      if (detail) for (const a of [0.4, 0.4 + Math.PI / 2]) hoop(green, q[0], q[1], z, 0.48, a); if (detail) { lathe(green, q[0], q[1], [[0.42, z - 0.06], [0.54, z - 0.06], [0.54, z + 0.06], [0.42, z + 0.06], [0.42, z - 0.06]], 8, { flat: true, top: false }); lathe(green, q[0], q[1], [[0.0, z - 0.14], [0.14, z], [0, z + 0.14]], 6); limb(green, [q[0], q[1], 22.2], [q[0], q[1], z], 0.05, 0.04, 4) } else lathe(green, q[0], q[1], [[0, z - 0.5], [0.5, z], [0, z + 0.5]], 6)
    }
  }
  /** A standing hoop, square in section. */
  function hoop(part: Part, x: number, y: number, z: number, r: number, a: number) {
    const n = 8, u: XY = [Math.cos(a), Math.sin(a)], w = 0.045
    for (let i = 0; i < n; i++) {
      const p = (t: number, rr: number, k: number): V3 => [x + u[0] * rr * Math.cos(t) - u[1] * k, y + u[1] * rr * Math.cos(t) + u[0] * k, z + rr * Math.sin(t)]
      const t0 = (2 * Math.PI * i) / n, t1 = (2 * Math.PI * (i + 1)) / n, tm = (t0 + t1) / 2, o: V3 = [u[0] * Math.cos(tm), u[1] * Math.cos(tm), Math.sin(tm)]
      poly(part, [p(t0, r + w, -w), p(t0, r + w, w), p(t1, r + w, w), p(t1, r + w, -w)], o)
      poly(part, [p(t0, r - w, -w), p(t0, r - w, w), p(t1, r - w, w), p(t1, r - w, -w)], [-o[0], -o[1], -o[2]])
      for (const g of [-1, 1]) poly(part, [p(t0, r - w, g * w), p(t0, r + w, g * w), p(t1, r + w, g * w), p(t1, r - w, g * w)], [-u[1] * g, u[0] * g, 0])
    }
  }

  // --- Grasmarkt (south-west) front
  {
    const F = FSo, X = (x: number) => x - SW[0]
    const A = axis(F, X(14.0), 2, 0.95, [[7.9, 10.25], [12.1, 13.8]])
    const B = axis(F, X(20.6), 5, 1.06, [[7.75, 10.95], [12.4, 14.5]]), Bl = axis(F, X(21.05), 4, 1.08, [[2.9, 6.1]])
    const small: Open[] = [26.0, 30.55].map((x: number): Open => ({ s: X(x), w: 0.85, h0: 12.95, h1: 14.0, lights: 2, fr: 0.16 }))
    wall(brown, F, rect(0, F.L, 0, 14.9), [...A.open, ...B.open, ...Bl.open, ...small]);
    [A, B, Bl].forEach((a: Axis) => dress(F, a))
    base(F, X(17.9)); eaves(F, 0, F.L, 0, 0.5); quoins(F, F.L, -1, PL, 14.68)
    if (detail) { fbox(stone, F, X(20.6) - 0.48, X(20.6) + 0.48, 9.55, 9.75, 0, 0.18); fbox(stone, F, X(20.6) - 0.5, X(20.6) + 0.5, 6.95, 7.95, 0, 0.3); fbox(stone, F, X(17.2), X(24.0), 6.75, 6.92, 0, 0.34) }
    for (const x of [8.6, 14.2, 19.8, 25.4]) dormer(F, X(x), -3.6)
    vent(F, X(20.4), -4.3, 19.9)
    // the bay window with its scrolled gable
    const x0 = 25.75, x1 = 30.75, D = 1.55, c = X((x0 + x1) / 2), h = (x1 - x0) / 2, FF = shift(F, D)
    const rows: [number, number, number][] = [[2.75, 6.0, 4.7], [7.95, 10.8, 9.5]]
    wall(stone, FF, rect(c - h, c + h, 0, 11.05), [-1, 0, 1].flatMap((k: number) => rows.map(([h0, h1, t]: [number, number, number]): Open => ({ s: c + k * 1.55, w: 1.2, h0, h1, lights: 2, trans: [t], fr: 0, dep: 0.28 }))))
    for (const g of [-1, 1]) {
      const p = (d: number): XY => { const q = F.P(c + g * h, 0, d); return [q[0], q[1]] }, f = g < 0 ? face(p(0), p(D)) : face(p(D), p(0))
      wall(stone, f, rect(0, f.L, 0, 11.05), rows.map(([h0, h1, t]: [number, number, number]): Open => ({ s: f.L / 2, w: 0.85, h0, h1, lights: 1, trans: [t], fr: 0, dep: 0.28 })))
    }
    if (!detail) { fbox(stone, F, c - h - 0.2, c + h + 0.2, 6.3, 7.1, 0, D + 0.2); fbox(stone, F, c - h - 0.2, c + h + 0.2, 11.0, 11.65, 0, D + 0.25) } else {
    fbox(stone, F, c - h - 0.12, c + h + 0.12, 6.3, 6.95, 0, D + 0.16); fbox(stone, F, c - h - 0.2, c + h + 0.2, 6.95, 7.1, 0, D + 0.26); fbox(stone, F, c - h - 0.1, c + h + 0.1, 10.95, 11.45, 0, D + 0.12); fbox(stone, F, c - h - 0.25, c + h + 0.25, 11.45, 11.65, 0, D + 0.32) }
    if (detail) for (const d of [-2.32, -0.78, 0.78, 2.32]) for (const [h0, h1] of rows) { const p = FF.P(c + d, 0, 0.1); lathe(stone, p[0], p[1], [[0.11, h0], [0.17, h0 + (h1 - h0) * 0.55], [0.13, h1 + 0.05]], 5, { top: false, bottom: true }) }
    const GF = shift(F, D - 0.1)
    fbox(stone, GF, c - 0.95, c + 0.95, 11.65, 13.35, -0.4, 0, ''); fbox(stone, GF, c - 1.35, c + 1.35, 13.35, 13.55, -0.45, 0.15, ''); fbox(stone, GF, c - 0.35, c + 0.35, 13.55, detail ? 14.6 : 14.78, -0.35, 0, 'b'); if (detail) fbox(stone, GF, c - 0.5, c + 0.5, 14.6, 14.78, -0.4, 0.1, '')
    { const q = GF.P(c, 0, -0.18); obelisk(q[0], q[1], 14.78, 1.55, 0.36) }
    for (const g of [-1, 1]) { scroll(stone, GF, c + g * 0.95, c + g * 2.5, 11.65, 13.3, -0.35, 0); if (detail) scroll(stone, GF, c + g * 0.35, c + g * 1.3, 13.55, 14.55, -0.3, 0) }
    if (detail) { fbox(stone, GF, c - 0.62, c + 0.62, 11.95, 13.05, 0, 0.12); for (const g of [-1, 1]) limb(stone, GF.P(c + g * 0.3, 12.1, 0.16), GF.P(c + g * 0.26, 12.9, 0.16), 0.13, 0.1, 5) }
    gablet(green, green, F, c, 2.4, 11.6, 14.0, D - 0.4, -0.05)
    // the glazed porch in the corner
    const R = face([11.5, -16.15], [17.85, -16.15]), pt = 4.95
    wall(stone, R, rect(0, R.L, 0, pt), [{ s: 1.0, w: 1.45, h0: 1.75, h1: 4.4, head: 'round', hs: 3.75, glass: 'door', fr: 0.14, plain: true, lights: 2 }, { s: 3.2, w: 1.35, h0: 2.3, h1: 4.35, head: 'round', hs: 3.75, lights: 2, fr: 0.14 }, { s: 5.25, w: 1.35, h0: 2.8, h1: 4.3, head: 'round', hs: 3.85, lights: 2, fr: 0.14 }])
    const RE = face([17.85, -16.15], [17.85, -13.5])
    wall(stone, RE, [[0, 0], [RE.L, 0], [RE.L, 6.75], [0, 5.2]], [{ s: 1.3, w: 1.15, h0: 1.2, h1: 3.9, head: 'round', hs: 3.32, glass: 'door', fr: 0.14, plain: true }])
    poly(green, [[11.3, -16.45, pt], [17.7, -16.45, pt], [17.7, -13.45, 6.6], [11.3, -13.45, 6.6]], [0, -1, 1])
    fbox(green, R, -0.2, 6.2, pt - 0.14, pt, 0, 0.3)
    plate(stone, face([17.95, -16.45], [17.95, -13.5]), [[0, 4.85], [2.95, 6.5], [2.95, 7.0], [2.2, 6.95], [1.2, 6.0], [0, 5.25]], -0.3, 0, true)
    if (detail) for (let i = 0; i < 3; i++) box(stone, 11.65, 13.4 + i * 0.3, -17.0 - i * 0.32, -16.15, 0, 1.6 - i * 0.17, 'nb'); else box(stone, 11.65, 13.6, -17.3, -16.15, 0, 1.4, 'nb')
  }

  // --- the link between the two halls, facing the Grasmarkt side street
  {
    const x = 11.45, F = face([x, YN], [x, -13.35])
    poly(brick, [[9.0, YN, 0], [OX1, YN, 0], [OX1, YN, 15.98], [9.0, YN, 15.98]], [0, 1, 0])
    wall(brown, F, rect(0, F.L, 0, 10.2), [{ s: 3.35, w: 3.0, h0: 7.3, h1: 9.8, lights: 3, fr: 0.2 }, { s: 3.35, w: 3.0, h0: 2.8, h1: 5.6, lights: 3, fr: 0.2, low: true }])
    base(F, 0, 3.8, 2.4)
    fbox(stone, F, 0, F.L, 10.0, 10.25, -0.02, 0.2)
    poly(stone, [[9.6, YN, 10.22], [x, YN, 10.22], [x, -13.3, 10.22], [9.6, -13.3, 10.22]], [0, 0, 1])
    balustrade([x + 0.1, YN + 1.1], [x + 0.1, -13.5], 10.25, 0.95, [0.3, 2.8], [], 0.28)
    const U = face([10.2, YN], [10.2, -13.3])
    wall(brown, U, rect(0, U.L, 10.2, 16.3), [{ s: 3.4, w: 3.2, h0: 11.6, h1: 14.2, lights: 3, fr: 0.25 }])
    fbox(green, U, 0, U.L, 16.08, 16.3, 0, 0.35)
  }

  // --- the Schoppensteel (north-west) wing: three gables over a tall limestone hall
  {
    const y0 = 0.45, F = face([WX, y0], [WX, YN]), S = (y: number) => y0 - y
    const op: Open[] = [], ws = [-1.1, -3.65, -6.2, -8.75, -11.3, -13.75]
    ws.forEach((y: number, i: number) => {
      op.push({ s: S(y), w: 1.45, h0: 7.45, h1: 11.7, lights: 2, trans: [8.9, 10.3], fr: 0, dep: 0.3 })
      if (i < 5) op.push({ s: S(y), w: 1.5, h0: 2.5, h1: 6.05, lights: 2, trans: [4.9], fr: 0, dep: 0.3 })
      else op.push({ s: S(y), w: 1.1, h0: 1.65, h1: 3.7, glass: 'door', fr: 0, dep: 0.4 })
    })
    const zS = 13.75, zV = 17.2, zR = 19.8
    // limestone up to the ovals, brick band between the floors
    wall(stone, F, rect(0, F.L, 0, zS), op)
    fbox(brown, F, 0, F.L, 6.3, 7.1, 0, 0.07, 'k')
    if (detail) { for (const y of ws) { const o = 13.0; const ring: XY[] = Array.from({ length: 12 }, (_: unknown, i: number): XY => [S(y) + 0.5 * Math.cos((Math.PI * i) / 6), o + 0.36 * Math.sin((Math.PI * i) / 6)]); flat(win, F, ring, 0.06); ringOval(F, S(y), o, 0.55, 0.42) } fbox(stone, F, 0, F.L, 7.1, 7.28, 0, 0.16) }
    else for (const y of ws) flat(win, F, Array.from({ length: 4 }, (_: unknown, i: number): XY => [S(y) + 0.55 * Math.cos((Math.PI * i) / 2), 13.0 + 0.45 * Math.sin((Math.PI * i) / 2)]), 0.06)
    const gs = [[-0.4, -5.4], [-5.4, -12.4], [-12.4, -17.8]].map(([a, b]: number[]) => [a, b, (a + b) / 2]); gs[0][0] = y0
    gs[0][2] = -2.6; gs[1][2] = -8.9
    const pts: XY[] = [[0, zS], [F.L, zS], [F.L, zV], [S(-17.8), zV], [S(-15.1), zR], [S(-12.4), zV], [S(-8.9), zR], [S(-5.4), zV], [S(-2.6), zR], [0, zV]]
    wall(brown, F, pts, [{ s: S(-2.6), w: 1.2, h0: 16.2, h1: 17.5, lights: 2, fr: 0.2 }, { s: S(-8.9), w: 1.9, h0: 16.2, h1: 17.5, lights: 3, fr: 0.2 }])
    gableTrim(F, [[0, zV], [S(-2.6), zR], [S(-5.4), zV], [S(-8.9), zR], [S(-12.4), zV], [S(-15.1), zR], [S(-17.8), zV]])
    for (const [a, b, c] of gs) saddle(() => WX - 0.12, -5.3, -7.2, a, b, c, zV, zR)
    if (detail) for (const y of [-2.6, -8.9, -15.1]) { const p = F.P(S(y), 0, -0.15); lathe(stone, p[0], p[1], [[0.36, zR - 0.05], [0.4, zR + 0.4], [0.3, zR + 0.75], [0, zR + 1.1]], 6, { bottom: true }) }
    // the flat valley between the last gable and the old hall's roof
    poly(roof, [[WX, -17.8, zV], [-7.2, -17.8, zV], [-7.2, -20.95, zV], [WX, -20.95, zV]], [0, 0, 1])
    poly(brown, [[WX, YN, 15.7], [WX, YN, zV], [WX, -20.95, zV]], [-1, 0, 0])
    // end wall over the round turret
    const E2 = face([-7.0, y0], [WX, y0]); flat(brown, E2, rect(0, E2.L, 0, zV), 0)
    // the little entrance with a copper canopy in the corner
    box(stone, WX - 1.05, WX, -14.8, -12.35, 0, 1.62, 'eb'); box(green, WX - 1.3, WX, -14.8, -12.0, 3.95, 4.2, 'e')
    if (detail) box(stone, WX - 1.15, WX - 0.95, -12.35, -12.15, 1.4, 3.96, 'tb')
  }
  /** Copings up a run of gables. */
  function gableTrim(F: Face, line: XY[]) {
    for (let i = 0; i < line.length - 1; i++) {
      const [p, q] = [line[i], line[i + 1]], w = detail ? 0.42 : 0.5
      flat(stone, F, orient([[p[0], p[1] - w], [q[0], q[1] - w], [q[0], q[1]], [p[0], p[1]]], true), 0.07)
      if (detail) { const n = 4; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = lerp(p[0], q[0], t), h = lerp(p[1], q[1], t) - w; flat(stone, F, rect(x - 0.24, x + 0.24, h - (k % 2 ? 0.3 : 0.55), h + 0.05), 0.07) } }
    }
  }
  /** A saddle roof running east from a gable front at x0 into the wing's west slope. */
  function saddle(xf: (y: number) => number, xr: number, xv: number, a: number, b: number, c: number, zv: number, zr: number) {
    poly(roof, [[xf(a), a, zv], [xf(c), c, zr], [xr, c, zr], [xv, a, zv]], [0, 1, 1])
    poly(roof, [[xf(b), b, zv], [xf(c), c, zr], [xr, c, zr], [xv, b, zv]], [0, -1, 1])
    poly(roof, [[xf(a), a, zv], [xf(c), c, zr], [xf(c) + 0.5, c, zr], [xf(a) + 0.5, a, zv]], [0, -1, -1]); poly(roof, [[xf(b), b, zv], [xf(c), c, zr], [xf(c) + 0.5, c, zr], [xf(b) + 0.5, b, zv]], [0, 1, -1])
  }
  // --- the round stair turret with its copper onion
  {
    const x = -14.75, y = 2.0, r = 2.35, n = detail ? 12 : 10
    lathe(stone, x, y, [[r, 0], [r, 19.2]], n, { ph: 0 })
    const seg = detail ? 12 : 10
    for (let i = 0; i < seg; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / seg, c: XY = [x + (r * Math.cos(Math.PI / n)) * Math.cos(a), y + (r * Math.cos(Math.PI / n)) * Math.sin(a)]
      if (Math.cos(a) > 0.2) continue // joined to the wings
      const t: XY = [-Math.sin(a), Math.cos(a)], F = face([c[0] - t[0] * 0.6, c[1] - t[1] * 0.6], [c[0] + t[0] * 0.6, c[1] + t[1] * 0.6])
      const k = 0.04
      // brick panels between limestone lesenes, shell niches over them
      const pan = (h0: number, h1: number, part: Part = brown) => flat(part, F, rect(0.16, 1.04, h0, h1), k + 0.02)
      pan(11.9, 14.0); pan(15.6, 18.1); if (detail) { pan(5.9, 7.2); pan(1.9, 2.8) }
      if (detail) for (const h of [10.4, 14.2, 18.2]) { const e = Array.from({ length: 5 }, (_: unknown, q: number): XY => [0.6 + 0.46 * Math.cos((Math.PI * q) / 4), h + 0.5 * Math.sin((Math.PI * q) / 4)]), ap = F.P(0.6, h + 0.04, 0.2); for (let q = 0; q < 4; q++) poly(stone, [F.P(e[q][0], e[q][1], 0), F.P(e[q + 1][0], e[q + 1][1], 0), ap], [F.N[0], F.N[1], 0.6]); poly(stone, [F.P(1.06, h, 0), F.P(0.14, h, 0), ap], [F.N[0], F.N[1], -1]) }
      const isWin = Math.cos(a) < -0.8
      if (isWin) { flat(win, F, rect(0.18, 1.02, 7.7, 10.0), k + 0.02); flat(win, F, [[0.24, 3.3], [0.96, 3.3], [0.96, 4.7], [0.8, 5.0], [0.4, 5.0], [0.24, 4.7]], k + 0.02); if (detail) { bar(stone, F, [0.6, 7.7], [0.6, 10.0], 0.09, 0, 0.13); bar(stone, F, [0.18, 9.0], [1.02, 9.0], 0.09, 0, 0.13); bar(stone, F, [0.6, 3.3], [0.6, 5.0], 0.08, 0, 0.13) } } else pan(7.7, 10.0)
    }
    if (detail) for (const h of [7.35, 11.25]) lathe(stone, x, y, [[r, h], [r + 0.16, h + 0.08], [r, h + 0.34]], n, { top: false, ph: 0 })
    lathe(stone, x, y, detail ? [[r, 19.0], [r + 0.3, 19.2], [r + 0.3, 19.45]] : [[r, 19.0], [r + 0.35, 19.45]], n, { ph: 0 })
    lathe(green, x, y, detail
      ? [[2.4, 19.45], [2.5, 20.1], [2.38, 20.9], [1.95, 21.6], [1.25, 22.15], [0.6, 22.6], [0.22, 23.1], [0.14, 24.3], [0.2, 24.4], [0.36, 24.7], [0.36, 24.95], [0.2, 25.25], [0.05, 25.4], [0.04, 27.6], [0, 27.7]]
      : [[2.4, 19.45], [2.4, 20.7], [1.3, 22.1], [0.2, 23.0], [0, 27.0]], detail ? 12 : 8)
    plate(green, face([x, y], [x - 1, y - 0.6]), [[0.03, 26.7], [1.1, 26.85], [0.75, 27.05], [1.1, 27.3], [0.03, 27.4]], -0.025, 0.025, true)
  }
  // --- the northern part of the wing: two gables, then the corner
  {
    const A: XY = [-8.55, 18.65], B: XY = [-9.7, 6.0], F = face(A, B), S = (y: number) => ((18.65 - y) / 12.65) * F.L
    const op: Open[] = []
    for (const [y, n] of [[16.4, 3], [12.2, 3], [8.0, 3]] as [number, number][]) { op.push({ s: S(y), w: 2.3, h0: 11.1, h1: 13.2, lights: n, fr: 0.18, trans: [12.5] }); op.push({ s: S(y), w: 2.3, h0: 7.0, h1: 9.7, lights: n, fr: 0.18, trans: [8.9] }); op.push({ s: S(y), w: 2.2, h0: 2.7, h1: 5.0, head: 'round', hs: 3.95, lights: n, fr: 0.16 }) }
    op.push({ s: S(15.5), w: 1.1, h0: 14.9, h1: 16.2, lights: 2, fr: 0.18 }, { s: S(9.15), w: 1.1, h0: 14.9, h1: 16.2, lights: 2, fr: 0.18 })
    const zV = 15.3, zR = 19.8, yv = 12.3
    wall(brown, F, [[0, 0], [F.L, 0], [F.L, zV], [S(9.15), zR], [S(yv), zV], [S(15.5), zR], [0, zV]], op)
    base(F, 0, F.L, 2.0)
    gableTrim(F, [[0.2, zV + 0.28], [S(15.5), zR], [S(yv), zV], [S(9.15), zR], [F.L, zV]])
    for (const [a, b, c] of [[18.65, yv, 15.5], [yv, 6.0, 9.15]]) saddle((y: number) => -8.55 - ((18.65 - y) / 12.65) * 1.15 - 0.12, -5.3, -7.2, a, b, c, zV, zR)
    if (detail) for (const y of [15.5, 9.15]) { const p = F.P(S(y), 0, -0.15); lathe(stone, p[0], p[1], [[0.34, zR - 0.05], [0.4, zR + 0.4], [0.28, zR + 0.75], [0, zR + 1.05]], 6, { bottom: true }) }
    const C1: XY = [-7.45, 18.65], K = face(NW, C1), t3 = [axis(K, K.L / 2, 3, 0.85, ROWS)]
    wall(brown, K, rect(0, K.L, 0, 14.9), t3.flatMap((a: Axis) => a.open)); t3.forEach((a: Axis) => dress(K, a)); base(K); eaves(K, 0, K.L, 0.5, 0); quoins(K, 0, 1, PL, 14.68)
    flat(brown, face(C1, A), rect(0, 1.1, 0, 15.4), 0)
    // the diagonal behind the turret
    const Dg = face(B, [-13.1, 2.9]); flat(brown, Dg, rect(0, Dg.L, 0, 15.22), 0)
    poly(roof, [[-9.7, 6.0, 15.22], [-13.1, 2.9, 15.22], [-13.1, 0.4, 15.22], [-7, 0.4, 15.22], [-7, 6.0, 15.22]], [0, 0, 1])
  }

  // --- roofs of the four wings round the courtyard
  {
    const seN: V3 = [SE[0] + 0.5, SE[1] - 0.5, EV], neN: V3 = [NE[0] + 0.5, NE[1] + 0.5, EV], nwN: V3 = [NW[0] - 0.5, NW[1] + 0.5, EV]
    const E1: V3 = [23.9, -3.0, 26.5], E2: V3 = [23.9, 16.4, 26.5], S1: V3 = [20.5, -6.2, 23.3], S0: V3 = [-3.0, -6.2, 23.3], N1: V3 = [20.5, 19.4, 23.3], N0: V3 = [-3.0, 19.4, 23.3]
    const cx0 = 4.9, cx1 = 12.9, cy0 = -3.2, cy1 = 12.3, cz = 16.2, sz = 20.3
    poly(green, [seN, neN, E2, E1], [1, 0, 1])
    poly(green, [seN, E1, S1], [0, -1, 1]); poly(green, [seN, S1, S0, [2.7, -13.64, EV]], [0, -1, 1])
    poly(green, [neN, N1, E2], [0, 1, 1]); poly(green, [neN, nwN, N0, N1], [0, 1, 1])
    // courtyard slopes
    const vS1: V3 = [17.3, cy0, sz], vS0: V3 = [0.35, cy0, sz], cSE: V3 = [cx1, cy0, cz], cNE: V3 = [cx1, cy1, cz], cSW: V3 = [cx0, cy0, cz], cNW: V3 = [cx0, cy1, cz]
    for (const q of [[E1, E2, vS1], [E1, vS1, S1], [E2, N1, cNE], [E2, cNE, cSE], [E2, cSE, vS1]] as V3[][]) poly(roof, q, [-1, 0, 1])
    poly(roof, [S0, S1, vS1, vS0], [0, 1, 1]); poly(roof, [N1, N0, cNW, cNE], [0, -1, 1])
    for (const q of [[N0, S0, cNW], [S0, vS0, cNW], [vS0, cSW, cNW]] as V3[][]) poly(roof, q, [1, 0, 1])
    poly(brown, [vS1, cSE, [cx1, cy0, sz]], [0, 1, 0]); poly(brown, [vS0, cSW, [cx0, cy0, sz]], [0, 1, 0])
    // courtyard walls, facing in
    const row = (F: Face, n: number, top: number) => { const op: Open[] = []; for (let i = 0; i < n; i++) for (const [h0, h1] of [[2.6, 5.6], [7.3, 10.2], [12.0, 14.4]]) op.push({ s: (F.L * (i + 0.5)) / n, w: 1.3, h0, h1, fr: 0.12, low: i % 2 === 0 || n < 3 }); flat(brown, F, rect(0, F.L, 0, top), 0); for (const o of op) if (detail) flat(win, F, shape(o), 0.06) }
    row(face([cx1, cy0], [cx0, cy0]), 3, sz); row(face([cx0, cy0], [cx0, cy1]), 4, cz); row(face([cx0, cy1], [cx1, cy1]), 3, cz); row(face([cx1, cy1], [cx1, cy0]), 4, cz)
    // west slope and the green east slope of the link
    const w1: V3 = [-9.3, 11.0, 15.2], w2: V3 = [-9.3, -21.3, 15.2], T: V3 = [-3.0, -25.9, 23.3]
    const wp: V3 = [-7.9, 18.65, EV]
    poly(roof, [N0, nwN, wp], [-1, 0, 1]); poly(roof, [N0, wp, w1], [-1, 0, 1]); poly(roof, [N0, w1, w2, T], [-1, 0, 1])
    poly(green, [S0, T, [2.7, -21.3, 16.0], [2.7, -13.64, EV]], [1, 0, 1])
    // the link's own hip roof
    const zE = 16.3, r0: V3 = [-1.0, -16.7, 19.2], r1: V3 = [7.3, -16.7, 19.2], a: V3 = [-1.0, -13.3, zE], b: V3 = [10.55, -13.3, zE], c: V3 = [10.55, -20.1, zE], d: V3 = [-1.0, -20.1, zE]
    poly(green, [a, b, r1, r0], [0, 1, 1]); poly(green, [b, c, r1], [1, 0, 1]); poly(roof, [c, d, r0, r1], [0, -1, 1])
    // wall between the link's north eave and the Grasmarkt slope
    poly(green, [[2.0, -13.3, 15.0], [10.55, -13.3, 15.0], [10.55, -13.3, zE], [2.0, -13.3, zE]], [0, 1, 0])
  }
  // --- on the ridges: the lantern, vents, the white louvre house
  {
    const x = 23.9, y = 6.5
    const h = 1.45
    box(green, x - h, x + h, y - h, y + h, 23.8, 27.7, 'b'); box(green, x - h - 0.2, x + h + 0.2, y - h - 0.2, y + h + 0.2, 27.7, 27.9, '')
    if (detail) for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]] as [XY, XY][]) {
      const F = face([x + a[0] * 1.6, y + a[1] * 1.6], [x + b[0] * 1.6, y + b[1] * 1.6]); fbox(green, F, 0, F.L, 28.8, 28.88, -0.07, 0, ''); for (let i = 0; i < 3; i++) fbox(green, F, Math.min(F.L - 0.05, (F.L * i) / 3), Math.min(F.L, (F.L * i) / 3 + 0.05), 27.9, 28.8, -0.06, -0.01, 'tb')
    }
    box(green, x - 0.95, x + 0.95, y - 0.95, y + 0.95, 27.9, 30.75, 'b')
    for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]] as [XY, XY][]) { const F = face([x + a[0] * 0.95, y + a[1] * 0.95], [x + b[0] * 0.95, y + b[1] * 0.95]); flat(roof, F, rect(0.4, 1.5, 28.7, 30.2), 0.06); if (detail) for (let i = 0; i < 4; i++) fbox(green, F, 0.4, 1.5, 28.8 + i * 0.36, 28.95 + i * 0.36, 0.06, 0.13, 'klr') }
    box(green, x - 1.15, x + 1.15, y - 1.15, y + 1.15, 30.75, 30.98, '')
    lathe(green, x, y, detail ? [[0.95, 30.98], [1.15, 31.35], [1.12, 31.75], [0.85, 32.1], [0.4, 32.35], [0.2, 32.6], [0.12, 33.1], [0.3, 33.35], [0.3, 33.6], [0.1, 33.85], [0.06, 34.1]] : [[0.95, 30.98], [1.15, 31.6], [0.25, 32.5], [0.15, 34.1]], detail ? 10 : 6)
    figure(green, x, y, 34.05, 1.25, [1, 0], 1)
    for (const yy of [-2.9, 16.3]) { box(green, x - 0.55, x + 0.55, yy - 0.8, yy + 0.8, 24.6, 27.75, 'b'); if (detail) { box(green, x - 0.68, x + 0.68, yy - 0.93, yy + 0.93, 27.3, 27.45, ''); for (const g of [-1, 1]) { const F = g > 0 ? face([x + 0.55, yy - 0.8], [x + 0.55, yy + 0.8]) : face([x - 0.55, yy + 0.8], [x - 0.55, yy - 0.8]); for (const s of [0.35, 0.8, 1.25]) flat(win, F, shape({ s, w: 0.3, h0: 26.75, h1: 27.2, head: 'round' }, 0, 3), 0.06) } } gablet(green, green, face([x - 0.65, yy - 0.95], [x + 0.65, yy - 0.95]), 0.65, 0.65, 27.75, 28.1, 0, -1.9); poly(green, [[x - 0.65, yy + 0.95, 27.75], [x + 0.65, yy + 0.95, 27.75], [x, yy + 0.95, 28.1]], [0, 1, 0]) }
    if (detail) for (const [a, b] of [[-3.0, -11.6], [-3.0, 19.2]]) { box(green, a - 0.45, a + 0.45, b - 0.7, b + 0.7, 22.7, 24.3, 'b'); if (detail) for (const g of [-1, 1]) { const F = g > 0 ? face([a + 0.45, b - 0.7], [a + 0.45, b + 0.7]) : face([a - 0.45, b + 0.7], [a - 0.45, b - 0.7]); for (const s of [0.35, 0.7, 1.05]) flat(win, F, shape({ s, w: 0.24, h0: 23.6, h1: 24.05, head: 'round' }, 0, 3), 0.06) } }
    { // white louvre house over the lift, on the courtyard slope
      const X0 = 1.5, X1 = 4.8, Y0 = 10.3, Y1 = 14.2; box(brown, X0, X1, Y0, Y1, 16, 23.2, 'b'); box(stone, X0 - 0.12, X1 + 0.12, Y0 - 0.12, Y1 + 0.12, 23.2, 23.45, '')
      const a = X0 + 0.45, b = X1 - 0.45, c = Y0 + 0.45, d = Y1 - 0.45; box(stone, a, b, c, d, 23.45, 25.5, 'bt')
      if (detail) for (const F of [face([a, c], [b, c]), face([b, c], [b, d]), face([b, d], [a, d]), face([a, d], [a, c])]) flat(roof, F, shape({ s: F.L / 2, w: F.L * 0.5, h0: 23.8, h1: 25.2, head: 'round' }, 0, 3), 0.06)
      const R = face([a - 0.25, c - 0.25], [b + 0.25, c - 0.25]); gablet(roof, stone, R, R.L / 2, R.L / 2, 25.5, 26.7, 0, -(d - c + 0.5)); poly(stone, [[a - 0.25, d + 0.25, 25.5], [b + 0.25, d + 0.25, 25.5], [(a + b) / 2, d + 0.25, 26.7]], [0, 1, 0])
    }
  }

  // ===== materials ================================================================
  const flood = (p: V3, n: V3) => {
    const [x, y, z] = p
    if (y > -35 || z < 3.3) return 0
    if (y > AY - 0.6 && z < 5.3 && n[2] < -0.3 && z > ZS) return 0.75 // the lit vaults
    if (z < 6.6 || n[2] < -0.5 || n[1] > 0.4) return 0
    return Math.abs(x - XC) < 6 && z < 16 ? 0.35 : 0.8
  }
  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    S(brick, { ...finish('brick-red', 0xa96f5a), floodlight: flood }),
    S(brown, finish('brick-brown', 0x93796d)),
    S(stone, { ...finish('sandstone', 0xc9b591), floodlight: flood }),
    S(roof, finish('roof-brown', 0x7b6467)),
    S(green, finish('copper-green', 0x93c2a8)),
    S(win, PALETTE.window),
  ]
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const n = parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0)
    const glb = writeGlb('bremen-rathaus', parts)
    const f = new URL(`../models/bremen-rathaus${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(f, glb)
    console.log(f, n, 'tris', glb.length, 'bytes', parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
