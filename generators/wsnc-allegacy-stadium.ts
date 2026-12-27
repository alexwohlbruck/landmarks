/**
 * Allegacy Federal Credit Union Stadium, Wake Forest football, 411 Deacon
 * Boulevard, Winston-Salem (Groves Stadium 1968-2007, BB&T Field to 2020,
 * Truist Field to 2023): the two grandstands, McCreary (Deacon) Tower of
 * 2008, Bridger Field House and the video board: procedural, CC0-1.0.
 * bun generators/wsnc-allegacy-stadium.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 319.5, the
 * field's long axis: +y is the field house end, -y Deacon Hill and the video
 * board, -x the home stand and the tower, +x the east stand.
 * Origin: -80.25486, 36.13072, the middle of OSM way/31358635 (the site, not
 * a building). z = 0 is the field. Elevation 0, not minus the field's depth:
 * the 1968 bowl is already in the map's terrain (Mapterhorn z15 has the field
 * flat at 0 and the rim at 8.5 m, as the lidar does), so the map's lowest
 * ground under the model is the field itself.
 *
 * Measured, USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017),
 * within a metre or two of the OSM outlines:
 *  - both stands are the same ring sector, +-24.4 deg about centres at
 *    (-79, -30.75) and (98.4, -30.75), rim radius 173 at z 23.6; the front
 *    wall steps out at 13.9 and 18.8 deg (radius 123.2, 127, 130.6) and up
 *    (1.9, 3.2, 4.6); nine vomitories each, 5.5 deg apart at radius 145;
 *  - the tower: main parapet 39.9, cornice 34.7, porch roofs 23.3, the
 *    barrel roof from 43 at its springing to 46.8, front overhang underside
 *    26.6, club terrace 19.5, light racks 44.2; concourse roofs 12.7;
 *  - the field house: 15.5 (parapet 15.9), corner blocks and terraces 11.2,
 *    the barrel roof 18.2-19, entrance blocks 11 and 6.5;
 *  - the video board's frame, top 33.8 and 30.5; floodlight masts 49 m (four
 *    pairs behind the east rim) and 35-38 m (one at each corner).
 * Published: the 2026 video board, 43 x 90 ft with two 43 x 15.5 ft side
 *  screens, which replaced the 2011 board seen by the lidar (Daktronics,
 *  30 March 2026); names and dates, Wikipedia and godeacs.com.
 *
 * Photos (evidence):
 *  s1 "BBT Field Deacon Tower Wake Forest University football stadium.jpg",
 *     BobHWS, CC BY-SA 3.0 (the home side in 2008)
 *     https://commons.wikimedia.org/wiki/File:BBT_Field_Deacon_Tower_Wake_Forest_University_football_stadium.jpg
 *  s2 "GrovesStadium1.jpg", Greenstrat, public domain (the east stand, 2008)
 *     https://commons.wikimedia.org/wiki/File:GrovesStadium1.jpg
 *  s3 "GrovesStadium2.jpg", Greenstrat, public domain (the tower's street
 *     front nearly finished, 2008: its porches were still in scaffolding)
 *     https://commons.wikimedia.org/wiki/File:GrovesStadium2.jpg
 *  s4 "GrovesStadium3.jpg", Greenstrat, public domain (the tower's field side)
 *     https://commons.wikimedia.org/wiki/File:GrovesStadium3.jpg
 *  s5 "BB&TFieldWakeForestUniversity.jpg", Ipitytheblue, CC BY-SA 3.0 (dusk)
 *     https://commons.wikimedia.org/wiki/File:BB%26TFieldWakeForestUniversity.jpg
 *  s6 "WakeForest-GrovesStadium-WFUvsVT-2004-pregame.jpg", User:B, CC BY-SA 4.0
 *     (the home stand from the end: a raked slab on columns; old press box)
 *     https://commons.wikimedia.org/wiki/File:WakeForest-GrovesStadium-WFUvsVT-2004-pregame.jpg
 * Aerial: NC OneMap Orthoimagery (latest), "free and unrestricted use": seat
 *  colours and aisles, roofs, the field house's plan, the board's shadow with
 *  its openings near the ground.
 *
 * Doubts: no open photo shows the field house, so its brick walls and pale
 * copings carry no windows or doors; the video board's frame below the
 * screens is read from its shadow; the tower's
 * south-east end repeats the photographed north-west end; the backs of the
 * stands follow the 2004 photo.
 * Left out: the field, its walls at the open end and Deacon Hill (ground);
 * goal posts, lettering, sloped logo tarps, the 2009 concession building
 * behind the east stand (separate), plaza walls and brick footbridges to it.
 * Night: windows, the screens and the floodlight heads glow (s5).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { box, prism, quad, type XY } from './dc-nationals-park'
import { mix, panel, writeLod, type Mat } from './clt-stadium-kit'

const ID = 'wsnc-allegacy-stadium'
const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1]
const rad = Math.PI / 180

// ---------------------------------------------------------------- the stands
const SC = -30.75, ECX = -79, WCX = 98.4, RIM = 173
const RAKE: [number, number][] = [[125.5, 1.9], [129, 3.5], [139, 7.6], [149, 11.9], [159, 16.6], [169, 21.4], [172.3, 23]]
const interp = (t: [number, number][], q: number) => {
  let i = 1
  while (i < t.length - 1 && q > t[i][0]) i++
  const [a, b] = [t[i - 1], t[i]]
  return a[1] + ((b[1] - a[1]) * (Math.min(b[0], Math.max(a[0], q)) - a[0])) / (b[0] - a[0])
}
const inverse = (z: number) => {
  for (let i = 1; i < RAKE.length; i++) if (RAKE[i][1] >= z) return RAKE[i - 1][0] + ((RAKE[i][0] - RAKE[i - 1][0]) * (z - RAKE[i - 1][1])) / (RAKE[i][1] - RAKE[i - 1][1])
  return RAKE[RAKE.length - 1][0]
}
const tier = (deg: number) => { const a = Math.abs(deg); return a < 13.9 ? { r: 123.2, z: 1.9 } : a < 18.8 ? { r: 127, z: 3.2 } : { r: 130.6, z: 4.6 } }
/** The detail model's steps, on one grid for every section so that neighbours meet without gaps. */
const ROWS = Array.from({ length: 24 }, (_, k) => 125.5 + ((RIM - 0.7 - 125.5) * k) / 24)
const TOWER_A = 16.7 // the tower stands behind the home stand between these angles
const CLUB = 162.8 // radius of the club terrace's front wall

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), bench = new Part(), dark = new Part(), win = new Part(), lamp = new Part()
  const block = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) => {
    prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, p, top)
    if (bottom) quad(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** A walled block with a pale coping and a roof set a little below it. */
  const coped = (poly: XY[], z0: number, z1: number, wallP: Part, roofP: Part, cap = stone, lip = 0.4) => {
    prism(poly, z0, z1 - 0.35, wallP, null)
    prism(poly, z1 - 0.35, z1, cap, null)
    const area = poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0), P = area > 0 ? poly : [...poly].reverse(), n = P.length
    const off = P.map((p, i): XY => {
      const a = P[(i + n - 1) % n], c = P[(i + 1) % n], d1 = [p[0] - a[0], p[1] - a[1]], d2 = [c[0] - p[0], c[1] - p[1]]
      const l1 = Math.hypot(d1[0], d1[1]), l2 = Math.hypot(d2[0], d2[1]), n1 = [-d1[1] / l1, d1[0] / l1], n2 = [-d2[1] / l2, d2[0] / l2], k = 0.55 / (1 + n1[0] * n2[0] + n1[1] * n2[1])
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]
    })
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      quad(cap, [[P[i][0], P[i][1], z1], [P[j][0], P[j][1], z1], [off[j][0], off[j][1], z1], [off[i][0], off[i][1], z1]], Z)
      quad(cap, [[off[i][0], off[i][1], z1 - lip], [off[j][0], off[j][1], z1 - lip], [off[j][0], off[j][1], z1], [off[i][0], off[i][1], z1]], [-(P[j][1] - P[i][1]), P[j][0] - P[i][0], 0])
    }
    prism(off, z1 - lip, z1 - lip, new Part(), roofP)
  }

  for (const S of [1, -1] as const) {
    // S = 1 the east stand, -1 the home stand; radius and angle to the map frame.
    const P = (r: number, a: number, z: number): V3 => S > 0 ? [ECX + r * Math.cos(a * rad), SC + r * Math.sin(a * rad), z] : [WCX - r * Math.cos(a * rad), SC + r * Math.sin(a * rad), z]
    const outward = (a: number): V3 => [S * Math.cos(a * rad), Math.sin(a * rad), 0]
    const inward = (a: number): V3 => { const o = outward(a); return [-o[0], -o[1], 0] }
    const along = (a: number, s: number): V3 => [-S * Math.sin(a * rad) * s, Math.cos(a * rad) * s, 0]
    const half = detail ? [0, 2.75, 5.5, 8.25, 11, 13.9, 16.7, 18.8, 21.6, 24.4] : [0, 5.5, 11, 13.9, 16.7, 18.8, 24.4]
    const angs = [...half.slice(1).map((a) => -a).reverse(), ...half]
    const backOf = (m: number) => (S < 0 && Math.abs(m) < TOWER_A ? CLUB : RIM - 0.7)
    const darkSeat = (m: number, r: number) => S < 0 ? Math.abs(m) < 11 : m > -11 && m < 5.5 && r > 141 && r < 149.5

    for (let i = 0; i < angs.length - 1; i++) {
      const a = angs[i], b = angs[i + 1], m = (a + b) / 2, t = tier(m), back = backOf(m)
      const start = Math.max(125.5, inverse(t.z))
      // Front wall, its coping, the walkway behind it.
      quad(brick, [P(t.r, a, 0), P(t.r, b, 0), P(t.r, b, t.z - 0.25), P(t.r, a, t.z - 0.25)], inward(m))
      quad(stone, [P(t.r - 0.12, a, t.z - 0.25), P(t.r - 0.12, b, t.z - 0.25), P(t.r - 0.12, b, t.z), P(t.r - 0.12, a, t.z)], inward(m))
      quad(stone, [P(t.r - 0.12, a, t.z), P(t.r - 0.12, b, t.z), P(start, b, t.z), P(start, a, t.z)], Z)
      quad(stone, [P(t.r - 0.12, a, t.z - 0.25), P(t.r - 0.12, b, t.z - 0.25), P(t.r, b, t.z - 0.25), P(t.r, a, t.z - 0.25)], [0, 0, -1])
      // The rake: planes, or steps of two rows each in the detail model.
      const rs = detail
        ? [start, ...ROWS.filter((r) => r > start + 0.01 && r < back - 0.01), back]
        : [...new Set([start, 141, 149.5, ...RAKE.map((q) => q[0]).filter((r) => r > start + 1 && r < back - 1 && Math.abs(r - 139) > 1 && Math.abs(r - 149) > 1), back])].sort((p, q) => p - q)
      for (let k = 0; k < rs.length - 1; k++) {
        const r0 = rs[k], r1 = rs[k + 1], z0 = interp(RAKE, r0), z1 = interp(RAKE, r1), p = darkSeat(m, (r0 + r1) / 2) ? dark : bench
        if (!detail) { quad(p, [P(r0, a, z0), P(r0, b, z0), P(r1, b, z1), P(r1, a, z1)], Z); continue }
        quad(p, [P(r0, a, z0), P(r0, b, z0), P(r0, b, z1), P(r0, a, z1)], inward(m))
        quad(p, [P(r0, a, z1), P(r0, b, z1), P(r1, b, z1), P(r1, a, z1)], Z)
      }
      if (back < RIM - 1) {
        // The club terrace's brick front.
        const zb = interp(RAKE, back)
        quad(brick, [P(back, a, zb - 0.2), P(back, b, zb - 0.2), P(back, b, 20), P(back, a, 20)], inward(m))
        quad(stone, [P(back, a, 20), P(back, b, 20), P(back + 0.5, b, 20), P(back + 0.5, a, 20)], Z)
        quad(brick, [P(back + 0.5, a, 19), P(back + 0.5, b, 19), P(back + 0.5, b, 20), P(back + 0.5, a, 20)], outward(m))
        quad(dark, [P(back + 0.5, a, 19.2), P(back + 0.5, b, 19.2), P(back + 7, b, 19.2), P(back + 7, a, 19.2)], Z)
        continue
      }
      // The rim, the slab's underside, the concourse wall under it.
      const T = 23.7, soffit = (r: number) => interp(RAKE, r) - 1.6, W0 = 151, under = interp(RAKE, back)
      quad(brick, [P(back, a, under), P(back, b, under), P(back, b, T), P(back, a, T)], inward(m))
      quad(stone, [P(back, a, T), P(back, b, T), P(RIM, b, T), P(RIM, a, T)], Z)
      quad(brick, [P(RIM, a, soffit(RIM)), P(RIM, b, soffit(RIM)), P(RIM, b, T), P(RIM, a, T)], outward(m))
      quad(stone, [P(W0, a, soffit(W0)), P(W0, b, soffit(W0)), P(RIM, b, soffit(RIM)), P(RIM, a, soffit(RIM))], [outward(m)[0], outward(m)[1], -2])
      quad(brick, [P(W0, a, 0), P(W0, b, 0), P(W0, b, soffit(W0)), P(W0, a, soffit(W0))], outward(m))
      if (detail) quad(dark, [P(W0 + 0.05, m - 0.8, 8.5), P(W0 + 0.05, m + 0.8, 8.5), P(W0 + 0.05, m + 0.8, 11), P(W0 + 0.05, m - 0.8, 11)], outward(m))
    }
    // Side walls where the front steps, and the two ends.
    for (const s of [-1, 1]) {
      for (const [deg, i, o] of [[13.9, tier(0), tier(15)], [18.8, tier(15), tier(20)]] as const) {
        const a = s * deg, zi = (r: number) => Math.max(i.z, interp(RAKE, r)), rx = inverse(o.z)
        quad(brick, [P(i.r, a, 0), P(o.r, a, 0), P(o.r, a, zi(o.r)), P(i.r, a, i.z)], along(a, s))
        quad(brick, [P(o.r, a, zi(o.r)), P(rx, a, o.z), P(rx, a, o.z), P(o.r, a, o.z)], along(a, -s))
        if (detail) {
          // The lower section's steps, where they stand above the next one's walkway.
          for (let k = 0; k < ROWS.length - 1; k++) {
            const r0 = ROWS[k], r1 = ROWS[k + 1], z1 = interp(RAKE, r1)
            if (r0 >= rx || z1 <= i.z) continue
            const e = Math.min(r1, rx), z0 = r0 < o.r ? interp(RAKE, r0) - 0.2 : Math.min(o.z, interp(RAKE, r0))
            quad(brick, [P(r0, a, z0), P(e, a, z0), P(e, a, z1), P(r0, a, z1)], along(a, s))
          }
        }
      }
      const a = s * 24.4, t = tier(24), n = along(a, s), rs = [t.r, inverse(t.z), 139, 149, 151]
      const top = (r: number) => Math.max(t.z, interp(RAKE, r))
      for (let k = 0; k < rs.length - 1; k++) quad(brick, [P(rs[k], a, 0), P(rs[k + 1], a, 0), P(rs[k + 1], a, top(rs[k + 1])), P(rs[k], a, top(rs[k]))], n)
      // The slab's edge: a pale stringer with a brown stripe.
      const rr = [151, 159, 169, RIM]
      for (let k = 0; k < rr.length - 1; k++) {
        const [r0, r1] = [rr[k], rr[k + 1]], z = (r: number, d: number) => interp(RAKE, r) + d
        quad(stone, [P(r0, a, z(r0, -1.6)), P(r1, a, z(r1, -1.6)), P(r1, a, z(r1, 0)), P(r0, a, z(r0, 0))], n)
      }
      // Coping up the end wall.
      const cs = [t.r - 0.12, inverse(t.z), 139, 149, 159, 169, RIM], da = (0.55 / 150) / rad
      for (let k = 0; k < cs.length - 1; k++) {
        const [r0, r1] = [cs[k], cs[k + 1]], z = (r: number) => (r >= 172 ? 24.05 : top(r) + 0.95), a1 = a - s * da
        quad(stone, [P(r0, a, z(r0)), P(r1, a, z(r1)), P(r1, a1, z(r1)), P(r0, a1, z(r0))], Z)
        quad(brick, [P(r0, a, top(r0)), P(r1, a, top(r1)), P(r1, a, z(r1)), P(r0, a, z(r0))], n)
        quad(stone, [P(r0, a1, top(r0) - 0.3), P(r1, a1, top(r1) - 0.3), P(r1, a1, z(r1)), P(r0, a1, z(r0))], [-n[0], -n[1], 0])
      }
      quad(brick, [P(t.r, a, t.z), P(t.r, a - s * da, t.z), P(t.r, a - s * da, t.z + 0.95), P(t.r, a, t.z + 0.95)], inward(a))
      quad(brick, [P(RIM, a, 21.4), P(RIM, a - s * da, 21.4), P(RIM, a - s * da, 24.05), P(RIM, a, 24.05)], outward(a))
    }
    // Columns under the outer edge.
    for (let k = -4; k <= 4; k++) {
      const a = k * 5.9
      if (S < 0 && Math.abs(a) < TOWER_A + 1) continue
      for (const r of detail ? [160, 168.5] : [168.5]) {
        const c = P(r, a, 0), h = interp(RAKE, r) - 1.5
        box(stone, [c[0], c[1], h / 2], [outward(a), along(a, 1), Z], [0.75, 0.5, h / 2])
      }
    }
    // Vomitories: a dark opening between sloping pale walls.
    for (let k = -4; k <= 4; k++) {
      const a = k * 5.5, w = 1.5 / 145 / rad, r0 = 142.6, r1 = 147.4, zr = (r: number) => interp(RAKE, r), L = detail ? 1.05 : 0.25, H = detail ? 1.8 : 1.25
      quad(dark, [P(r0, a - w, zr(r0) + L), P(r0, a + w, zr(r0) + L), P(r1, a + w, zr(r1) + L), P(r1, a - w, zr(r1) + L)], Z)
      const th = 0.45 / 145 / rad
      for (const s of [-1, 1]) {
        const i = a + s * w, o = a + s * (w + th), top = (r: number) => zr(r) + H
        quad(stone, [P(r0, i, top(r0)), P(r0, o, top(r0)), P(r1, o, top(r1)), P(r1, i, top(r1))], Z)
        quad(stone, [P(r0, o, zr(r0) - 0.3), P(r1, o, zr(r1) - 0.3), P(r1, o, top(r1)), P(r0, o, top(r0))], along(a, s))
        quad(stone, [P(r0, i, zr(r0) - 0.3), P(r1, i, zr(r1) - 0.3), P(r1, i, top(r1)), P(r0, i, top(r0))], along(a, -s))
        quad(stone, [P(r0, i, zr(r0) - 0.3), P(r0, o, zr(r0) - 0.3), P(r0, o, top(r0)), P(r0, i, top(r0))], inward(a))
      }
      quad(stone, [P(r1, a - w - th, zr(r1)), P(r1, a + w + th, zr(r1)), P(r1, a + w + th, zr(r1) + H), P(r1, a - w - th, zr(r1) + H)], inward(a))
      quad(stone, [P(r1, a - w - th, zr(r1) + H), P(r1, a + w + th, zr(r1) + H), P(r1 + 0.5, a + w + th, zr(r1) + H), P(r1 + 0.5, a - w - th, zr(r1) + H)], Z)
      quad(stone, [P(r1 + 0.5, a - w - th, zr(r1)), P(r1 + 0.5, a + w + th, zr(r1)), P(r1 + 0.5, a + w + th, zr(r1) + H), P(r1 + 0.5, a - w - th, zr(r1) + H)], outward(a))
    }
    // Stairs between the sections.
    for (let k = -4; k < 4; k++) {
      const a = Math.abs(k + 0.5) === 2.5 ? Math.sign(k + 0.5) * 13.2 : (k + 0.5) * 5.5, w = (detail ? 0.6 : 0.75) / 145 / rad, up = detail ? 1.05 : 0.14, t = tier(a), back = backOf(a), r0 = Math.max(125.5, inverse(t.z))
      const rs = [r0, ...RAKE.map((q) => q[0]).filter((r) => r > r0 + 1 && r < back - 1), back - 0.4]
      for (let j = 0; j < rs.length - 1; j++) quad(stone, [P(rs[j], a - w, interp(RAKE, rs[j]) + up), P(rs[j], a + w, interp(RAKE, rs[j]) + up), P(rs[j + 1], a + w, interp(RAKE, rs[j + 1]) + up), P(rs[j + 1], a - w, interp(RAKE, rs[j + 1]) + up)], Z)
    }
    if (detail) {
      // Rails along the field wall and the rim.
      const rail = (r: number, z: number, a: number, b: number) => {
        const p = P(r, a, z), q = P(r, b, z), L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: V3 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L, 0], n: V3 = [-u[1], u[0], 0]
        box(bench, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z + 1], [u, n, Z], [L / 2, 0.06, 0.06], true)
        box(bench, [p[0], p[1], z + 0.5], [u, n, Z], [0.06, 0.06, 0.5])
      }
      for (let i = 0; i < angs.length - 1; i++) {
        const m = (angs[i] + angs[i + 1]) / 2, t = tier(m)
        rail(t.r + 0.2, t.z, angs[i], angs[i + 1])
        if (backOf(m) > RIM - 1) rail(RIM - 0.35, 23.7, angs[i], angs[i + 1])
      }
    }
  }

  // ----------------------------------------------------------- the tower
  // Everything is mirrored about y = TM; `m` is the distance from it.
  const TM = -30, E = 46.5, TOP = 39.9
  const front = (m: number, d = 0): XY => [WCX - Math.sqrt((166.2 + d) ** 2 - m * m), TM + m]
  const ms = detail ? [-46.5, -39, -31, -24.8, -18.7, -12.5, -6.2, 0, 6.2, 12.5, 18.7, 24.8, 31, 39, 46.5] : [-46.5, -31, -18.7, -6.2, 6.2, 18.7, 31, 46.5]
  const SPLIT = -75.5, OVER = 26.7
  const strip = (p: Part, d: number, z0: number, z1: number, a = -E, b = E) => {
    const q = [a, ...ms.filter((m) => m > a + 0.5 && m < b - 0.5), b]
    for (let i = 0; i < q.length - 1; i++) {
      const A = front(q[i], d), B = front(q[i + 1], d)
      quad(p, [[...A, z0], [...B, z0], [...B, z1], [...A, z1]], X)
    }
  }
  const shelf = (p: Part, d0: number, d1: number, z: number, up: 1 | -1) => {
    for (let i = 0; i < ms.length - 1; i++) { const A = front(ms[i], d0), B = front(ms[i + 1], d0), C = front(ms[i + 1], d1), D = front(ms[i], d1); quad(p, [[...A, z], [...B, z], [...C, z], [...D, z]], [0, 0, up]) }
  }
  // Field side: white bands and two storeys of glass, over the open club level.
  const G1: [number, number] = [28.1, 31.4], G2: [number, number] = [33.1, 37]
  strip(white, 0, OVER, G1[0]); strip(win, 0.12, G1[0], G1[1]); strip(white, 0, G1[1], G2[0]); strip(win, 0.12, G2[0], G2[1]); strip(white, 0, G2[1], TOP)
  shelf(white, 0, 3.4, OVER, -1)
  strip(win, 3.4, 22.6, OVER); strip(brick, 3.4, 19, 22.6)
  if (detail) {
    strip(stone, -0.05, 32.9, 33.25); strip(stone, -0.05, 27.9, 28.2)
    for (let i = 0; i <= 44; i++) {
      const m = -44.5 + (89 * i) / 44, A = front(m - 0.09, 0.02), B = front(m + 0.09, 0.02)
      for (const g of [G1, G2]) quad(white, [[...A, g[0]], [...B, g[0]], [...B, g[1]], [...A, g[1]]], X)
    }
    for (const m of [-31, -13, 13, 31]) { const A = front(m - 1.4, 0.0), B = front(m + 1.4, 0.0); quad(bench, [[...A, G2[0]], [...B, G2[0]], [...B, G2[1]], [...A, G2[1]]], X) }
    for (const m of [-24.8, -12.5, 0, 12.5, 24.8]) { const c = front(m, 3.2); box(stone, [c[0], c[1], 22.8], [X, Y, Z], [0.3, 0.35, 3.8]) }
  } else for (let i = 1; i < 8; i++) { const m = -E + (2 * E * i) / 8, A = front(m - 0.35, -0.1), B = front(m + 0.35, -0.1); quad(white, [[...A, G2[0]], [...B, G2[0]], [...B, G2[1]], [...A, G2[1]]], X) }
  // The end bases of brick, standing on the stand.
  for (const s of [-1, 1]) {
    const a = s * 31, b = s * E, q: XY[] = [front(a, -1.2), front(b, -1.2), [front(b, 3.6)[0], TM + b], [front(a, 3.6)[0], TM + a]]
    prism(q, 16, 22.6, brick, stone)
    const A = front(s * 31, 0.9), B = front(s * E, 0.9)
    quad(win, [[...A, 22.6], [...B, 22.6], [...B, OVER], [...A, OVER]], X)
    quad(win, [[...A, 22.6], [front(s * 31, 3.5)[0], TM + s * 31, 22.6], [front(s * 31, 3.5)[0], TM + s * 31, OVER], [...A, OVER]], [0, -s, 0])
  }
  // Roof, and the white end walls with their corner windows.
  const wall0 = (d: number): XY => front(E, d)
  for (let i = 0; i < ms.length - 1; i++) { const A = front(ms[i]), B = front(ms[i + 1]); quad(white, [[...A, TOP - 1], [...B, TOP - 1], [-88, B[1], TOP - 1], [-88, A[1], TOP - 1]], Z) }
  for (const s of [-1, 1]) {
    const x1 = wall0(0)[0], y = TM + s * E, w = (p: Part, a: number, b: number, z0: number, z1: number, o: number) => quad(p, [[a, y + s * o, z0], [b, y + s * o, z0], [b, y + s * o, z1], [a, y + s * o, z1]], [0, s, 0])
    w(white, SPLIT, x1, OVER, TOP, 0); w(brick, SPLIT, x1 - 2.6, 8, OVER, 0)
    quad(white, [[SPLIT, y, TOP], [x1, y, TOP], [x1 - 0.2, y - s * 0.6, TOP], [SPLIT, y - s * 0.6, TOP]], Z)
    quad(white, [[SPLIT, y - s * 0.6, TOP - 1], [x1, y - s * 0.6, TOP - 1], [x1, y - s * 0.6, TOP], [SPLIT, y - s * 0.6, TOP]], [0, -s, 0])
    for (const g of [G1, G2]) { w(win, x1 - 5, x1, g[0], g[1], 0.05); if (detail) { w(win, SPLIT + 2.2, SPLIT + 3.2, g[0] + 0.7, g[1] - 0.4, 0.05); w(white, x1 - 2.6, x1 - 2.4, g[0], g[1], 0.08) } }
  }
  // Parapet behind the field front.
  shelf(white, 0, 0.6, TOP, 1)
  for (let i = 0; i < ms.length - 1; i++) { const A = front(ms[i], 0.6), B = front(ms[i + 1], 0.6); quad(white, [[...A, TOP - 1], [...B, TOP - 1], [...B, TOP], [...A, TOP]], [-1, 0, 0]) }

  // Street side, drawn for one half and mirrored.
  const CORN = 34.7, LEDGE = 23.3, STREET = 8.4
  for (const s of [-1, 1]) {
    const pt = (x: number, m: number): XY => [x, TM + s * m]
    /** A flush panel on the wall from `a` to `b`, whose outside is the street. */
    const pan = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, off = 0.06, arch = false) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      return s < 0 ? panel(p, b, a, L - s1, L - s0, z0, z1, off, arch) : panel(p, a, b, s0, s1, z0, z1, off, arch)
    }
    /** A pier of brick with stone bands. */
    const pylon = (x0: number, x1: number, m0: number, m1: number, z1: number) => {
      const q = (g: number): XY[] => [pt(x0 - g, m0 - g), pt(x1 + g, m0 - g), pt(x1 + g, m1 + g), pt(x0 - g, m1 + g)]
      prism(q(0), 0, z1 - 0.9, brick, null)
      prism(q(0.35), z1 - 0.9, z1, stone, stone)
      for (const [z, h, g] of [[LEDGE - 0.9, 1, 0.35], [CORN - 0.6, 0.6, 0.25], ...(detail ? [[37.3, 0.45, 0.1], [21, 0.4, 0.1], [16.1, 0.4, 0.1], [14.6, 0.4, 0.1]] : [[16, 0.6, 0.12]])]) {
        const r = q(g), z0 = z + h
        prism(r, z, z0, stone, stone)
        quad(stone, r.map(([a, b]): V3 => [a, b, z]), [0, 0, -1])
      }
      const c = (m1 - m0) / 2, w = detail ? 0.95 : 1.1
      for (const [z0, z1b] of [[9.2, 14.4], [17, 20.3], [24.4, 33.2], [35.4, 37.2]]) pan(win, pt(x0, m1), pt(x0, m0), c - w, c + w, z0, z1b)
      return c
    }
    const A = pt(-85.2, 43.6), B = pt(-88.8, 15), L = Math.hypot(A[0] - B[0], A[1] - B[1]) // wing wall, from the corner pylon inwards
    prism([A, B, pt(SPLIT, 15), pt(SPLIT, 43.6)], 0, LEDGE - 0.9, brick, null)
    prism([A, B, pt(SPLIT, 15), pt(SPLIT, 43.6)], LEDGE - 0.9, TOP, stone, null)
    // Cornice, ledge and parapet cap run along the wing.
    const run = (z0: number, z1: number, out: number, back = 0.4) => {
      const u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n: XY = s > 0 ? [u[1], -u[0]] : [-u[1], u[0]], sgn = n[0] < 0 ? 1 : -1, o = (p: XY, d: number): XY => [p[0] + n[0] * d * sgn, p[1] + n[1] * d * sgn]
      const q = [o(A, out), o(B, out), o(B, -back), o(A, -back)]
      prism(q, z0, z1, stone, stone)
      quad(stone, q.map(([a, b]): V3 => [a, b, z0]), [0, 0, -1])
    }
    run(LEDGE - 0.9, LEDGE, 0.7); run(CORN - 1.1, CORN, 1.2); run(TOP - 0.45, TOP, 0.25, 0.7)
    // Three bays: two tall windows and a blank one, between four round columns.
    const cols = [0.9, 10.1, 19.1, 27.8] // from the corner pylon to the centre one
    for (const c of cols) {
      const u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], p: XY = [A[0] + u[0] * c - 0.45, A[1] + u[1] * c], n = detail ? 12 : 6, r = 0.8
      const ring = (q: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [p[0] + q * Math.cos((2 * Math.PI * i) / n), p[1] + q * Math.sin((2 * Math.PI * i) / n), z])
      stone.loft(detail ? [ring(r * 1.3, LEDGE), ring(r * 1.3, LEDGE + 0.5), ring(r, LEDGE + 0.6), ring(r * 0.85, CORN - 1.9), ring(r * 1.25, CORN - 1.6), ring(r * 1.25, CORN - 1.1)] : [ring(r, LEDGE), ring(r * 0.9, CORN - 1.1)])
    }
    for (const [s0, s1] of [[11.5, 17.7], [20.4, 26.6]]) {
      pan(win, A, B, s0, s1, 23.9, 32)
      if (detail) { for (const t of [1 / 3, 2 / 3]) { const c = s0 + (s1 - s0) * t; pan(stone, A, B, c - 0.09, c + 0.09, 23.9, 32, 0.1) } for (const z of [26.4, 29.4]) pan(stone, A, B, s0, s1, z, z + 0.16, 0.1) }
    }
    const small = detail ? [6.2, 8.6, 11, 15.2, 17.6, 20, 22.4] : [8.4, 17.6, 22]
    for (const c of small) pan(win, A, B, c - (detail ? 0.65 : 1.3), c + (detail ? 0.65 : 1.3), 35.3, 37.1)
    // The brick bay by the corner pylon and its broad window; stone courses.
    pan(win, A, B, 1.6, 6.3, 16.2, 19)
    if (detail) for (const z of [12.4, 14.6, 20.8]) pan(stone, A, B, 0, 7.4, z, z + 0.4)
    // The porch: a deep brick arcade of two arches with a terrace on top.
    const PX = -94.4, p0 = pt(PX, 37), p1 = pt(PX, 15.1), PL = 21.9
    prism([p0, p1, pt(-88, 15.1), pt(-86, 37)], 0, LEDGE - 1, brick, null)
    prism([pt(PX - 0.45, 37.4), pt(PX - 0.45, 15.1), pt(-88, 15.1), pt(-86, 37.4)], LEDGE - 1, LEDGE, stone, stone)
    for (const c of [6.2, 15.7]) {
      if (detail) pan(stone, p0, p1, c - 4.05, c + 4.05, STREET, 20, 0.05, true)
      pan(win, p0, p1, c - 3.6, c + 3.6, STREET, 19.6, 0.09, true)
      if (detail) { pan(brick, p0, p1, c - 3.6, c + 3.6, 15.7, 16.1, 0.12); for (const t of [-1.2, 1.2]) pan(brick, p0, p1, c + t - 0.12, c + t + 0.12, STREET, 15.7, 0.12) }
    }
    if (detail) for (const [a, b] of [[0, 1.9], [10.4, 11.5], [20, PL]]) for (const z of [12.4, 15.6]) pan(stone, p0, p1, a, b, z, z + 0.4)
    pylon(-97, -88.3, 9.8, 15.1, 40.4)
    pylon(-87.6, -82, 43.4, 49, 40.4)
    // Brick end wall, stepping back from the corner pylon to the white end.
    prism([pt(-82, E - 0.5), pt(SPLIT, E - 0.5), pt(SPLIT, 48.6), pt(-82, 48.6)], 0, CORN - 0.4, brick, stone)
    prism([pt(-82, 43), pt(SPLIT, 43), pt(SPLIT, E - 0.5), pt(-82, E - 0.5)], CORN - 0.4, TOP, brick, stone)
    if (detail) for (const z of [24.5, 29.8]) block(stone, -78.6, SPLIT + 0.8, Math.min(TM + s * 48.6, TM + s * 50), Math.max(TM + s * 48.6, TM + s * 50), z, z + 0.7, stone, true)
    for (const z of [25.4, 30.7]) quad(win, [[-79.6, TM + s * 48.66, z], [-76.4, TM + s * 48.66, z], [-76.4, TM + s * 48.66, z + 2.6], [-79.6, TM + s * 48.66, z + 2.6]], [0, s, 0])
  }
  // Low concourse buildings beside the tower.
  coped([[-58.6, 42.4], [-65.8, 45.6], [-69.1, 38.2], [-72.7, 39.2], [-76, 30], [-80.3, 18.4], [-68, 18.4]], 0, 13, brick, white)
  coped([[-68, -78.4], [-76, -78.4], [-72, -90], [-68.8, -98.9], [-65, -106.3], [-62.4, -111.8], [-55.3, -108.5], [-57.6, -102.9]], 0, 13, brick, white)

  // The middle of the street front, under the barrel roof.
  const arcZ = (m: number, up = 0) => 46.8 + up - (m * m) / 96
  const CX = -94.6
  const W = 9.9
  block(brick, CX, -88, TM - W, TM + W, 0, LEDGE - 0.9, null)
  block(stone, CX - 0.6, -88, TM - W, TM + W, LEDGE - 0.9, LEDGE, stone, true)
  const steps = detail ? 10 : 6
  for (let i = 0; i < steps; i++) {
    const a = -W + (2 * W * i) / steps, b = -W + (2 * W * (i + 1)) / steps
    quad(stone, [[CX, TM + a, LEDGE], [CX, TM + b, LEDGE], [CX, TM + b, arcZ(b)], [CX, TM + a, arcZ(a)]], [-1, 0, 0])
  }
  block(stone, CX - 1, CX, TM - W, TM + W, CORN - 1.1, CORN, stone, true)
  const c0: XY = [CX, TM + W], c1: XY = [CX, TM - W]
  for (const c of [1.1, 5.4, 14.4, 18.7]) {
    const n = detail ? 12 : 6, r = 0.8, p: XY = [CX - 0.35, TM + W - c]
    const ring = (q: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [p[0] + q * Math.cos((2 * Math.PI * i) / n), p[1] + q * Math.sin((2 * Math.PI * i) / n), z])
    stone.loft(detail ? [ring(r * 1.3, LEDGE), ring(r * 1.3, LEDGE + 0.5), ring(r, LEDGE + 0.6), ring(r * 0.85, CORN - 1.9), ring(r * 1.25, CORN - 1.6), ring(r * 1.25, CORN - 1.1)] : [ring(r, LEDGE), ring(r * 0.9, CORN - 1.1)])
  }
  panel(win, c0, c1, 6.9, 12.9, 28.4, 32.3)
  if (detail) for (const t of [8.9, 10.9]) panel(stone, c0, c1, t - 0.09, t + 0.09, 28.4, 32.3, 0.1)
  block(stone, CX - 1.7, CX, TM - 3.7, TM + 3.7, 27.4, 28.2, stone, true)
  for (const c of detail ? [3.6, 6.7, 9.9, 13.1, 16.2] : [5, 9.9, 14.8]) panel(win, c0, c1, c - (detail ? 0.65 : 1.1), c + (detail ? 0.65 : 1.1), 35.3, 37.1)
  // Great arched entrance and the two small doorways beside it.
  panel(stone, c0, c1, 9.9 - 4.2, 9.9 + 4.2, STREET, 20.4, 0.05, true)
  panel(win, c0, c1, 9.9 - 3.6, 9.9 + 3.6, STREET, 19.8, 0.09, true)
  for (const c of [2.7, 17.1]) panel(win, c0, c1, c - 0.9, c + 0.9, STREET, 14.6)
  if (detail) { panel(stone, c0, c1, 6.3, 13.5, 12.2, 12.6, 0.13); for (const t of [8.1, 9.9, 11.7]) panel(stone, c0, c1, t - 0.1, t + 0.1, STREET, 12.2, 0.13); for (const [a, b] of [[0, 1.8], [18, 19.8]]) for (const z of [12.4, 15.6]) panel(stone, c0, c1, a, b, z, z + 0.4) }

  // The barrel roof: a wide vault behind the field front, a narrower one out to the street.
  const H = 19.2
  const vault = (x0: (m: number) => number, x1: (m: number) => number, h: number, n: number, th: number) => {
    for (let i = 0; i < n; i++) {
      const a = -h + (2 * h * i) / n, b = -h + (2 * h * (i + 1)) / n
      quad(bench, [[x0(a), TM + a, arcZ(a, th)], [x1(a), TM + a, arcZ(a, th)], [x1(b), TM + b, arcZ(b, th)], [x0(b), TM + b, arcZ(b, th)]], Z)
      for (const [x, d] of [[x0, -1], [x1, 1]] as const) quad(white, [[x(a), TM + a, arcZ(a, th - 0.7)], [x(b), TM + b, arcZ(b, th - 0.7)], [x(b), TM + b, arcZ(b, th)], [x(a), TM + a, arcZ(a, th)]], [d, 0, 0])
      quad(white, [[x0(a), TM + a, arcZ(a, th - 0.7)], [x1(a), TM + a, arcZ(a, th - 0.7)], [x1(b), TM + b, arcZ(b, th - 0.7)], [x0(b), TM + b, arcZ(b, th - 0.7)]], [0, 0, -1])
    }
    for (const s of [-1, 1]) quad(white, [[x0(s * h), TM + s * h, arcZ(h, th - 0.7)], [x1(s * h), TM + s * h, arcZ(h, th - 0.7)], [x1(s * h), TM + s * h, arcZ(h, th)], [x0(s * h), TM + s * h, arcZ(h, th)]], [0, s, 0])
  }
  const nV = detail ? 16 : 8, fx = (d: number) => (m: number) => front(m, d)[0]
  vault(() => -88, fx(0.2), H, nV, 0)
  vault(() => CX - 0.9, () => -87.9, W + 0.1, detail ? 8 : 4, 0.15)
  // The press level under it: glass, then a white tympanum.
  for (let i = 0; i < nV; i++) {
    const a = -H + 0.6 + ((2 * H - 1.2) * i) / nV, b = -H + 0.6 + ((2 * H - 1.2) * (i + 1)) / nV, A = front(a, 1), B = front(b, 1)
    quad(win, [[...A, TOP - 1], [...B, TOP - 1], [...B, 42.3], [...A, 42.3]], X)
    quad(white, [[...A, 42.3], [...B, 42.3], [...B, arcZ(b, -0.6)], [...A, arcZ(a, -0.6)]], X)
    // Its back wall to the street, either side of the middle.
    quad(stone, [[-87.8, TM + a, TOP - 1], [-87.8, TM + b, TOP - 1], [-87.8, TM + b, arcZ(b, -0.6)], [-87.8, TM + a, arcZ(a, -0.6)]], [-1, 0, 0])
  }
  for (const s of [-1, 1]) {
    const y = TM + s * (H - 0.6), x1 = front(H - 0.6, 1)[0]
    quad(white, [[-87.8, y, TOP - 1], [x1, y, TOP - 1], [x1, y, arcZ(H - 0.6, -0.6)], [-87.8, y, arcZ(H - 0.6, -0.6)]], [0, s, 0])
    quad(stone, [[CX, TM + s * W, TOP - 1], [-87.8, TM + s * W, TOP - 1], [-87.8, TM + s * W, arcZ(W)], [CX, TM + s * W, arcZ(W)]], [0, s, 0])
    // Floodlight racks on the roof, leaning on struts.
    const a = front(s * 21, 1), b = front(s * 41.5, 1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = u[1] > 0 ? [u[1], -u[0], 0] : [-u[1], u[0], 0], c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
    const at = (t: number, d: number, z: number): V3 => [c[0] + u[0] * t + n[0] * d, c[1] + u[1] * t + n[1] * d, z]
    for (const [z, d] of [[42.6, 0.4], [43.7, -0.3]]) {
      box(bench, at(0, d, z), [u, n, Z], [L / 2, 0.3, 0.16], true)
      if (detail) for (let k = 0; k < 20; k++) { const t = -L / 2 + (L * (k + 0.5)) / 20; box(bench, at(t, d + 0.35, z + 0.25), [u, n, Z], [0.36, 0.22, 0.36], true); box(lamp, at(t, d + 0.6, z + 0.25), [u, n, Z], [0.29, 0.04, 0.29]) }
      else { box(bench, at(0, d + 0.3, z + 0.3), [u, n, Z], [L / 2, 0.2, 0.4], true); box(lamp, at(0, d + 0.53, z + 0.3), [u, n, Z], [L / 2 - 0.2, 0.04, 0.3]) }
    }
    for (const t of [-L / 2 + 1, 0, L / 2 - 1]) box(bench, at(t, -0.2, 41.2), [u, n, Z], [0.18, 0.3, 2.4])
  }
  if (detail) for (const [x, y, w, d, h] of [[-79, 8, 2, 1.5, 1.2], [-82, 1, 1.4, 1.4, 1], [-78, -66, 1.2, 9, 1], [-83, -56, 1.3, 1.3, 1], [-80.5, -72, 1.2, 1.2, 0.9]]) box(bench, [x, y, 38.9 + h / 2], [X, Y, Z], [w, d, h / 2])

  // ------------------------------------------------------ Bridger Field House
  const FM = 10.75
  coped([[-11.2, 48], [32.7, 48], [32.7, 69.3], [26.2, 69.3], [26.2, 80], [-4.6, 80], [-4.6, 69.3], [-11.2, 69.3]], 0, 15.9, brick, stone)
  for (const s of [-1, 1]) {
    const f = (d: number, y: number): XY => [FM + s * d, y]
    coped([f(15.4, 69.3), f(21.9, 69.3), f(21.9, 75.7), f(15.4, 75.7)], 0, 11.7, brick, stone)
    coped([f(21.9, 48.2), f(31, 57.6), f(21.9, 66.6)], 0, 11.7, brick, stone)
    // Footbridge from the terrace corner to the concourse behind the stand.
    const a = f(30.4, 57.1), b = f(46.5, 41.6), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [-u[1], u[0], 0], c = mix(a, b, 0.5)
    for (const k of [-1, 1]) box(brick, [c[0] + n[0] * k * 1.45, c[1] + n[1] * k * 1.45, 7.45], [u, n, Z], [L / 2, 0.2, 1], true)
    box(stone, [c[0], c[1], 6.8], [u, n, Z], [L / 2, 1.3, 0.3], true)
  }
  const bow = (h: number, y0: number, rise: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const x = h - (2 * h * i) / n; return [FM + x, y0 + rise * (1 - (x / h) ** 2)] as XY })
  const nb = detail ? 12 : 6
  coped([[FM - 8.3, 79.8], [FM + 8.3, 79.8], ...bow(8.3, 80.6, 4.4, nb)], 0, 16, brick, stone)
  coped([[FM - 14, 79.8], [FM + 14, 79.8], [FM + 14, 89], [FM + 10, 89], [FM + 10, 93.8], [FM - 10, 93.8], [FM - 10, 89], [FM - 14, 89]], 0, 11.3, brick, stone)
  coped([[FM - 14, 88.8], [FM + 14, 88.8], ...bow(14, 94.8, 2.9, nb)], 0, 7.3, brick, stone)
  coped([[-13.2, 45.8], [-10.4, 43.2], [32, 43.2], [34.8, 45.8], [32.9, 48.1], [-11.3, 48.1]], 0, 7.6, brick, stone, stone, 1.1)
  // Its barrel roof and the plant beside it.
  const bv = (x: number) => 18.1 + 0.95 * (1 - ((x - FM) / 5) ** 2), nB = detail ? 10 : 6
  for (let i = 0; i < nB; i++) {
    const a = FM - 5 + (10 * i) / nB, b = FM - 5 + (10 * (i + 1)) / nB
    quad(bench, [[a, 56, bv(a)], [b, 56, bv(b)], [b, 76.6, bv(b)], [a, 76.6, bv(a)]], Z)
    for (const [y, d] of [[56, -1], [76.6, 1]]) quad(stone, [[a, y, 15.4], [b, y, 15.4], [b, y, bv(b)], [a, y, bv(a)]], [0, d, 0])
  }
  for (const s of [-1, 1]) quad(stone, [[FM + s * 5, 56, 15.4], [FM + s * 5, 76.6, 15.4], [FM + s * 5, 76.6, 18.1], [FM + s * 5, 56, 18.1]], [s, 0, 0])
  for (const s of [-1, 1]) { block(bench, FM + s * 2.9 - 1.7, FM + s * 2.9 + 1.7, 51.8, 55.6, 15.4, 18.2); if (detail) block(dark, FM + s * 2.9 - 1.4, FM + s * 2.9 + 1.4, 52.1, 55.3, 18.2, 18.35) }

  // --------------------------------------------------------- the video board
  const BM = 8.75, BY = -127
  for (const x of [-13.6, -4.4, 4.4, 13.6]) block(stone, BM + x - 1.3, BM + x + 1.3, BY - 5.3, BY - 0.6, 0, 15.6)
  block(stone, BM - 23, BM + 23, BY - 5.5, BY - 0.4, 15.4, 30.4, stone, true)
  block(stone, BM - 12.9, BM + 12.9, BY - 5.5, BY - 0.4, 30.4, 33.9)
  block(stone, BM - 23, BM - 19.5, BY - 5.3, BY - 0.6, 0, 15.6)
  block(stone, BM + 19.5, BM + 23, BY - 5.3, BY - 0.6, 0, 15.6)
  // Screens 13.1 m high: 27.4 m wide in the middle, 4.7 m at each side, in a charcoal surround.
  const z0 = 16.6
  block(dark, BM - 19.3, BM + 19.3, BY - 0.4, BY + 0.1, z0 - 0.5, z0 + 13.6, dark, true)
  const scr = (a: number, b: number) => quad(win, [[a, BY + 0.15, z0], [b, BY + 0.15, z0], [b, BY + 0.15, z0 + 13.1], [a, BY + 0.15, z0 + 13.1]], Y)
  scr(BM - 13.7, BM + 13.7)
  for (const s of [-1, 1]) scr(BM + s * 16.6 - 2.35, BM + s * 16.6 + 2.35)

  // -------------------------------------------------------- floodlight masts
  const mast = (x: number, y: number, z1: number, poles: number[], w: number, h: number) => {
    const L = Math.hypot(9.7 - x, SC - y), f: V3 = [(9.7 - x) / L, (SC - y) / L, 0], u: V3 = [-f[1], f[0], 0]
    const at = (t: number, d: number, z: number): V3 => [x + u[0] * t + f[0] * d, y + u[1] * t + f[1] * d, z]
    for (const t of poles) {
      const n = detail ? 8 : 4, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const c = at(t, 0, z); return [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n), z] })
      bench.loft([ring(0.45, 0), ring(0.24, z1 - 0.5)]); bench.cap(ring(0.24, z1 - 0.5), true)
    }
    const rows = 3
    for (let r = 0; r < rows; r++) {
      const z = z1 - 0.7 - (r * (h - 1)) / (rows - 1)
      box(bench, at(0, 0.5, z - 0.35), [u, f, Z], [w / 2, 0.45, 0.12], true)
      if (detail) { const k = Math.round(w / 1.05); for (let i = 0; i < k; i++) { const t = -w / 2 + (w * (i + 0.5)) / k; box(bench, at(t, 0.85, z + 0.1), [u, f, Z], [0.36, 0.22, 0.4], true); box(lamp, at(t, 1.1, z + 0.1), [u, f, Z], [0.29, 0.04, 0.32]) } }
      else { box(bench, at(0, 0.8, z + 0.1), [u, f, Z], [w / 2, 0.2, 0.5], true); box(lamp, at(0, 1.03, z + 0.1), [u, f, Z], [w / 2 - 0.2, 0.04, 0.38]) }
    }
  }
  for (const [x, y] of [[90, 18.4], [95.4, -10.8], [95, -52.4], [89.2, -80.6]]) mast(x, y, 49, [-2, 2], 8, 7)
  for (const [x, y, z] of [[61, 43, 35.1], [-40.3, 43, 35.9], [59.6, -106.2, 38.1], [-39.9, -107, 38]]) mast(x, y, z, [0], 6.3, 4.6)

  if (!detail) stone.take(white) // the low model's six materials: the two pale tones share one
  const mats: Mat[] = [
    { part: brick, material: finish('deacon-brick', 0xc4785a) },
    { part: stone, material: PALETTE.stone },
    { part: white, material: finish('tower-panel', 0xf1f2f2) },
    { part: bench, material: finish('aluminium', 0xb9bab8) },
    { part: dark, material: finish('seat-charcoal', 0x5c6169) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ]
  return mats
}

if (import.meta.main) for (const detail of [false, true]) await writeLod(ID, 'Allegacy Federal Credit Union Stadium', build(detail), { source: 'generators/wsnc-allegacy-stadium.ts' }, detail)
