// Alexander Nevsky Church (Aleksander Nevskij Kirke), Bredgade 53,
// Copenhagen: the Russian church of 1881-83. CC0-1.0.
// bun generators/copenhagen-alexander-nevsky-kirke.ts
// Writes models/copenhagen-alexander-nevsky-kirke.glb and models/copenhagen-alexander-nevsky-kirke.detail.glb.
//
// Map frame: x along the church's axis towards the Bredgade front (bearing
// 115.2), y to its left, z up, metres. The placement's bearing 25.2 turns it
// onto the map. Origin: the area centroid of OSM way/55601707.
//
// Sources
// - OSM way/55601707 (outline) and its building:parts way/382956000 to
//   382956034: the plan, the tower block's depth, the domes' line, the five
//   roof dormers (two south, three north), the rear rooms and their heights.
//   https://www.openstreetmap.org/way/55601707
// - Wikipedia, for the three onion domes over the Bredgade gable:
//   https://en.wikipedia.org/wiki/Alexander_Nevsky_Church,_Copenhagen
// - Photos, Wikimedia Commons:
//   - "Alexander Nevsky Church, Copenhagen (45128848371)", JD Lasica from Pleasanton, CA, US, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Church,_Copenhagen_(45128848371).jpg
//   - "Alexander Nevsky Church-Copenhagen", Yair Haklai, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Church-Copenhagen.jpg
//   - "Russian Church Copenhagen - aerial", Rob Deutscher from Melbourne, Australia, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Russian_Church_Copenhagen_-_aerial.jpg
//   - "Aleksander Nevskij Kirk, Kbh 2017", Luca Sartoni from Vienna, Austria, CC BY-SA 2.0
//     https://commons.wikimedia.org/wiki/File:Aleksander_Nevskij_Kirk,_Kbh_2017.jpg
//   - "Alexander Nevsky Church, Copenhagen - DSC07153", Daderot, CC0
//     https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Church,_Copenhagen_-_DSC07153.JPG
//   - "Alexander Nevsky Church, Copenhagen - DSC07154", Daderot, CC0
//     https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Church,_Copenhagen_-_DSC07154.JPG
//   - "Kopenhagen - Russisch-Orthodoxe Kirche - Russisk-ortodokse kirke - panoramio", giggel, CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Kopenhagen_-_Russisch-Orthodoxe_Kirche_-_Russisk-ortodokse_kirke_-_panoramio.jpg
//   - "Kopenhagen - Russisch-Orthodoxe Kirche - Russisk-ortodokse kirke - panoramio (1)", Edgar El, CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Kopenhagen_-_Russisch-Orthodoxe_Kirche_-_Russisk-ortodokse_kirke_-_panoramio_(1).jpg
//   - "Russian orthodox church in Copenhagen (15844689446)", storebukkebruse, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Russian_orthodox_church_in_Copenhagen_(15844689446).jpg
//   - "Kopenhagen - Turm der Russisch-Orthodoxe Kirche – Tårn Russisk-ortodokse kirke - panoramio (1)", Edgar El, CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Kopenhagen_-_Turm_der_Russisch-Orthodoxe_Kirche_%E2%80%93_T%C3%A5rn_Russisk-ortodokse_kirke_-_panoramio_(1).jpg
//   - "Alexander Nevsky Church - onion domes", Pete White from Thornhill, Scotland, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Church_-_onion_domes.jpg
//   - "Kopenhaga - cerkiew św.Aleksandra Newskiego - panoramio", krysi@, CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Kopenhaga_-_cerkiew_%C5%9Bw.Aleksandra_Newskiego_-_panoramio.jpg
//   - "20060917 maria fiodorovna kph", User:Zserghei, Public domain
//     https://commons.wikimedia.org/wiki/File:20060917_maria_fiodorovna_kph.jpg
//   - "Hansens Palæ and Alexander Nevsky Church, Bredgade, Cph 2017", Rudolphous, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Hansens_Pal%C3%A6_and_Alexander_Nevsky_Church,_Bredgade,_Cph_2017.jpg
//   - "Copenhague-København (desembre 2013) - panoramio (8)", EliziR, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:Copenhague-K%C3%B8benhavn_(desembre_2013)_-_panoramio_(8).jpg
//   - "City Circle Line being built - Marmorkirken", Dragør Luftfoto ( http://www.dragoerluftfoto.dk/ ), CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:City_Circle_Line_being_built_-_Marmorkirken.jpg
//
// Measured (OSM): the plan. Scaled from photos: every height on the front and
// the towers. Two street photos (the first and second in the list above) were matched together with a camera
// solve on OSM's 16.5 m front; it fits to a few pixels and gives 34.4 m
// to the top of the middle cross and 30.3 m for the side ones. The view from
// the Marble Church's gallery then set the domes' and drums' proportions.
// Counted in photos: three gilded domes, the middle one larger and higher;
// three belfry arches with bells; two arched windows either side of the great
// cross; four small framed windows; 5 street windows; about 14 grey brick
// courses between plinth and eaves (every second one in the low model); two
// portal arches and four gallery arches in the entrance wing; eight
// colonnettes round each drum.
//
// Estimated: the number and size of the long sides' round-headed windows (one
// photo shows the first); the heights of the rear rooms (OSM tags).
// Plain on purpose: the rear walls. No licensed photo shows their windows.
// Not floodlit: the one licensed night photo shows street light only, so
// only the windows glow.
// Left out: the carving on the cross and frames, the drums' slit windows, the
// iron gate and fence, the bust of Maria Feodorovna.
// Doubts: OSM gives the domes 25 and 27 m and the ridge 19 m; the photos put
// them higher (30.3, 34.4 and about 20.4) and were followed.
import { Part, type MaterialSpec, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { bandTris, beam as bar, box, flat, lathe, planar, report, type XY } from './sf-de-young'
import { PALETTE, finish } from './palette'

/** The shared bar winds its faces inwards; a negative width mirrors it, so they face out. */
const beam = (p: Part, a: V3, b: V3, w: number, h = w) => bar(p, a, b, -w, h)

const ID = 'copenhagen-alexander-nevsky-kirke'
const F = 10.3 // the Bredgade front
const C = 0.35 // the front's axis
const HW = 8.25 // half the front
const TB = 7.2 // back of the tower block
const REAR = -7.4 // back of the nave
const GRAN = 4.2, SILL = 5.3, BELF = 13.15, EAVE = 13.75, RIDGE = 20.4, TOW = 19.35
const DX = 8.8 // the domes' line
const SIDE = 2.94 // side domes off the axis
const roofZ = (s: number) => RIDGE - (Math.abs(s) * (RIDGE - EAVE)) / 8.6

/** A wall plane: s along it (to the right, seen from outside), z up, d out of it. */
type Wall = (s: number, z: number, d?: number) => V3
const front: Wall = (s, z, d = 0) => [F + d, C + s, z]
const back = (x: number): Wall => (s, z, d = 0) => [x - d, C - s, z]
const left = (y: number): Wall => (s, z, d = 0) => [s, y - d, z] // faces -y
const right = (y: number): Wall => (s, z, d = 0) => [-s, y + d, z] // faces +y

const rect = (a: number, b: number, z0: number, z1: number): XY[] => [[a, z0], [b, z0], [b, z1], [a, z1]]
const arch = (c: number, h: number, z0: number, zs: number, n: number): XY[] => {
  const o: XY[] = [[c - h, z0], [c + h, z0]]
  for (let k = 0; k <= n; k++) { const t = (Math.PI * k) / n; o.push([c + h * Math.cos(t), zs + h * Math.sin(t)]) }
  return o
}
/** A flat polygon on a wall. */
function face(p: Part, w: Wall, pts: XY[], d = 0) {
  const o = w(0, 0, d), u = w(1, 0, d)
  planar(p, o, [u[0] - o[0], u[1] - o[1], 0], [0, 0, 1], pts)
}
/** The rim of a polygon between depths d0 (back) and d1 (front), facing out (or in, for a hole). */
function rim(p: Part, w: Wall, pts: XY[], d0: number, d1: number, hole = false) {
  let a = 0
  pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; a += q[0] * r[1] - r[0] * q[1] })
  const ring = a > 0 !== hole ? pts : [...pts].reverse()
  ring.forEach((q, i) => {
    const r = ring[(i + 1) % ring.length]
    p.quad(w(q[0], q[1], d0), w(r[0], r[1], d0), w(r[0], r[1], d1), w(q[0], q[1], d1))
  })
}
/** A slab with openings: its front face, its edge and the openings' reveals. */
function slab(p: Part, w: Wall, outer: XY[], holes: XY[][], d0: number, d1: number, edge = true, reveal = d0) {
  for (const t of bandTris([outer, ...holes])) p.tri(...(t.map((q) => w(q[0], q[1], d1)) as [V3, V3, V3]))
  if (edge) rim(p, w, outer, d0, d1)
  for (const h of holes) rim(p, w, h, reveal, d1, true)
}
/** A box on a wall, without its hidden back. */
function boss(p: Part, w: Wall, a: number, b: number, z0: number, z1: number, d: number, d0 = 0) {
  face(p, w, rect(a, b, z0, z1), d); rim(p, w, rect(a, b, z0, z1), d0, d)
}
/** The band between two half-round arches about (c, zs). */
const arcBand = (c: number, r0: number, r1: number, zs: number, n: number): XY[] => {
  const o: XY[] = []
  for (let k = 0; k <= n; k++) { const t = (Math.PI * k) / n; o.push([c + r1 * Math.cos(t), zs + r1 * Math.sin(t)]) }
  for (let k = n; k >= 0; k--) { const t = (Math.PI * k) / n; o.push([c + r0 * Math.cos(t), zs + r0 * Math.sin(t)]) }
  return o
}
/** A quad turned to face along `out`. */
function toward(p: Part, a: V3, b: V3, c: V3, d: V3, out: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = (u[1] * v[2] - u[2] * v[1]) * out[0] + (u[2] * v[0] - u[0] * v[2]) * out[1] + (u[0] * v[1] - u[1] * v[0]) * out[2]
  if (k >= 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
}
/** Cut a convex polygon to z0..z1. */
function clip(pts: XY[], z0: number, z1: number): XY[] {
  const half = (q: XY[], z: number, s: number) => {
    const o: XY[] = []
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length], da = s * (a[1] - z), db = s * (b[1] - z)
      if (da >= -1e-9) o.push(a)
      if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) o.push([a[0] + ((b[0] - a[0]) * da) / (da - db), z])
    })
    return o
  }
  const o = half(half(pts, z0, 1), z1, -1)
  return o.filter((a, i) => { const b = o[(i + 1) % o.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6 })
}

export function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), slate = new Part(), gold = new Part(), copper = new Part(), win = new Part()
  const seg = detail ? 10 : 6

  // Courses of grey brick through the red. 14 between plinth and eaves
  // (counted), every second one in the low model.
  const pitch = detail ? 0.6 : 1.2, grey = detail ? 0.24 : 0.5
  const striped = (w: Wall, pts: XY[], d = 0) => {
    const lo = Math.min(...pts.map((q) => q[1])), hi = Math.max(...pts.map((q) => q[1]))
    for (let k = -2; k < 40; k++) {
      const z = SILL + k * pitch
      for (const [p, a, b] of [[stone, z, z + grey], [brick, z + grey, z + pitch]] as [Part, number, number][]) {
        if (b <= lo + 1e-6 || a >= hi - 1e-6) continue
        const q = clip(pts, a, b)
        if (q.length > 2) face(p, w, q, d)
      }
    }
  }
  /** A bracketed cornice along a wall: a band, a row of blocks, a slab. */
  const cornice = (w: Wall, a: number, b: number, z: number, h: number, out: number, p = stone, d0 = 0) => {
    boss(stone, w, a, b, z, z + h * 0.68, 0.04, d0)
    boss(stone, w, a, b, z, z + h * 0.3, out * 0.35)
    boss(p, w, a - out, b + out, z + h * 0.68, z + h, out)
    if (detail) {
      const n = Math.max(2, Math.round((b - a) / 0.42))
      for (let i = 0; i < n; i++) { const c = a + ((i + 0.5) * (b - a)) / n; boss(stone, w, c - 0.1, c + 0.1, z + h * 0.3, z + h * 0.68, out * 0.75) }
    }
  }

  // --- Granite ground storey ---
  const gz0 = 1.0, gz1 = 3.35
  const gw: [number, number][] = [[-5.9, -4.85], [-1.75, -0.75], [-0.5, 0.5], [0.75, 1.75], [4.85, 5.9]]
  slab(stone, front, rect(-HW, HW, 0, GRAN), gw.map(([a, b]) => rect(a, b, gz0, gz1)), -0.3, 0, false)
  for (const [a, b] of gw) {
    face(win, front, rect(a, b, gz0, gz1), -0.3)
    if (detail) { boss(stone, front, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, gz0, gz1, -0.2, -0.3); boss(stone, front, a, b, 2.45, 2.57, -0.2, -0.3) }
  }
  boss(stone, front, -HW - 0.2, HW + 0.2, 3.75, GRAN, 0.22, -0.3)
  if (detail) {
    boss(stone, front, -HW - 0.08, HW + 0.08, 0, 0.75, 0.1)
    for (const [a, b] of [[-HW, -5.95], [-4.8, -1.85], [1.85, 4.8], [5.95, HW]])
      for (let k = 0; k < 4; k++) boss(stone, front, a, b, 0.98 + k * 0.62, 1.5 + k * 0.62, 0.1)
  }

  // --- The front above it ---
  // corner strips, set-back window bays, the pilasters of the tower, the panel
  const gable = (a: number, b: number): XY[] => [[a, GRAN], [b, GRAN], [b, roofZ(b) - 0.1], [a, roofZ(a) - 0.1]]
  const B1 = 3.35, B2 = 4.65, B3 = 6.3, BD = -0.16, PD = -0.26
  for (const s of [-1, 1]) {
    const o = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
    striped(front, gable(...o(B3, HW)))
    striped(front, gable(...o(B2, B3)), BD)
    striped(front, rect(...o(B1, B2), GRAN, 18.7))
    // returns where the planes step
    const step = (at: number, dir: number, z1: number, d: number) => {
      const y = C + s * at, x0 = F + d
      toward(brick, [x0, y, GRAN], [F, y, GRAN], [F, y, z1], [x0, y, z1], [0, dir * s, 0])
    }
    step(B3, -1, roofZ(B3), BD); step(B2, 1, roofZ(B2), BD); step(B1, -1, BELF + 0.05, PD)
    // the small framed windows, two to a bay
    for (const [z0, z1] of [[6.25, 8.2], [9.95, 11.85]]) {
      const c = s * 5.45, out = rect(c - 0.47, c + 0.47, z0, z1), hole = rect(c - 0.23, c + 0.23, z0 + 0.3, z1 - 0.28)
      slab(stone, front, out, [hole], BD, 0.04); face(win, front, hole, BD + 0.03)
    }
    // stepped corbels under the rake, iron anchor
    if (detail) {
      for (let k = 0; k < 4; k++) { const c = s * (4.95 + k * 0.42), z = 13.75 - k * 0.42; boss(k % 2 ? stone : brick, front, c - 0.2, c + 0.2, z - 0.35, z, 0.02, BD) }
      const c = s * 4
      boss(slate, front, c - 0.06, c + 0.06, 12.1, 13.2, 0.1)
      for (const e of [-1, 1]) boss(slate, front, c + e * 0.24 - 0.13, c + e * 0.24 + 0.13, 12.25, 12.6, 0.08)
      boss(slate, front, c - 0.2, c + 0.2, 12.75, 12.9, 0.08)
    } else boss(slate, front, s * 4 - 0.22, s * 4 + 0.22, 12.2, 13.1, 0.08)
    // the raking cornice and its slate coping
    const [r0, r1] = [4.6, HW + 0.2]
    const rake = (t0: number, t1: number): XY[] => [[s * r0, roofZ(r0) + t0], [s * r1, roofZ(r1) + t0], [s * r1, roofZ(r1) + t1], [s * r0, roofZ(r0) + t1]]
    for (const [p, t0, t1, d] of [[stone, -0.75, -0.55, 0.12], [stone, -0.3, 0.02, 0.34], [slate, 0.02, 0.16, 0.42]] as [Part, number, number, number][]) {
      face(p, front, rake(t0, t1), d); rim(p, front, rake(t0, t1), 0, d)
    }
    if (detail) for (let k = 0; k < 8; k++) { const c = r0 + 0.25 + k * 0.45; boss(stone, front, s * c - 0.1, s * c + 0.1, roofZ(c) - 0.55, roofZ(c) - 0.28, 0.26) }
  }

  // --- The diamond panel, the great cross and its two windows ---
  face(stone, front, rect(-B1, B1, GRAN, BELF), PD)
  const nx = detail ? 8 : 6, dw = (2 * B1) / nx, dh = detail ? 0.95 : 1.27
  for (let r = 0; r < 40; r++) {
    const z = SILL + 0.25 + (r * dh) / 2 + dh * 0.1
    if (z > BELF - 0.35) break
    for (let i = 0; i <= nx; i++) {
      const c = -B1 + (i + (r % 2 ? 0 : 0.5)) * dw
      if (c > B1 + 0.01) continue
      // hidden behind the cross and frames
      if (Math.abs(c) < 0.25 && z > 5.6 && z < 12) continue
      if (Math.abs(Math.abs(c) - 1.6) < 0.7 && z > 6.7 && z < 9.6) continue
      const h = dw * 0.34, v = dh * 0.34
      const pts: XY[] = ([[c, z - v], [c + h, z], [c, z + v], [c - h, z]] as XY[]).map(([a, b]) => [Math.max(-B1, Math.min(B1, a)), b])
      face(brick, front, pts.filter((q, k) => { const n = pts[(k + 1) % 4]; return Math.hypot(q[0] - n[0], q[1] - n[1]) > 1e-6 }), PD + 0.05)
      if (detail && Math.abs(c) < B1 - 0.1) face(stone, front, [[c, z - v * 0.36], [c + h * 0.36, z], [c, z + v * 0.36], [c - h * 0.36, z]], PD + 0.09)
    }
  }
  boss(brick, front, -B1, B1, GRAN, SILL - 0.25, -0.02, PD)
  const rm = detail ? 0.06 : 0.1 // the dark weathered edge of the carved stone
  for (const s of [-1, 1]) {
    const c = s * 1.72, out = rect(c - 0.88, c + 0.88, 6.4, 9.9), hole = arch(c, 0.42, 7.0, 8.85, seg)
    boss(slate, front, c - 0.88 - rm, c + 0.88 + rm, 6.4 - rm, 9.9 + rm, PD + 0.12, PD)
    slab(stone, front, out, [hole], PD, 0.02, true, PD + 0.12); face(win, front, hole, PD + 0.15)
    if (detail) slab(stone, front, rect(c - 0.8, c + 0.8, 6.5, 9.8), [rect(c - 0.62, c + 0.62, 6.72, 9.58)], 0.02, 0.12)
  }
  const cx = (a: number, b: number, z0: number, z1: number, d: number) => boss(stone, front, a, b, z0, z1, d, PD)
  for (const [a, b, z0, z1] of [[-0.3 - rm, 0.3 + rm, 7.4 - rm, 12.3 + rm], [-1.62 - rm, 1.62 + rm, 10.1 - rm, 10.75 + rm]]) boss(slate, front, a, b, z0, z1, 0.06, PD)
  cx(-0.3, 0.3, 7.4, 12.3, 0.16); cx(-1.62, 1.62, 10.1, 10.75, 0.18)
  cx(-0.17, 0.17, 5.5, 7.4, 0.02)
  if (detail) {
    const ring: XY[] = Array.from({ length: 12 }, (_, k) => [0.4 * Math.cos((k * Math.PI) / 6), 6.75 + 0.4 * Math.sin((k * Math.PI) / 6)])
    face(stone, front, ring, 0.12); rim(stone, front, ring, PD, 0.12)
    const hub: XY[] = ring.map(([a, z]) => [a * 0.5, 6.75 + (z - 6.75) * 0.5])
    face(stone, front, hub, 0.2); rim(stone, front, hub, 0.12, 0.2)
    cx(-0.3, 0.3, 5.35, 5.6, 0.12); cx(-0.24, 0.24, 5.85, 6.05, 0.1)
    boss(stone, front, -0.17, 0.17, 7.55, 12.15, 0.22, 0.16); boss(stone, front, -1.47, 1.47, 10.27, 10.58, 0.24, 0.18)
  } else cx(-0.36, 0.36, 6.4, 7.1, 0.12)

  // --- The belfry: three round arches with the bells hanging in them ---
  const AC = [-2, 0, 2], ZS = 15.55
  const hood: XY[] = [[-3.05, BELF], [3.05, BELF]]
  for (const c of [...AC].reverse()) for (let k = 0; k <= seg; k++) {
    const t = (Math.PI * k) / seg, x = c + 1.05 * Math.cos(t), z = ZS + 1.3 * Math.sin(t)
    if ((c < 2 && x > c + 1) || (c > -2 && x < c - 1)) continue
    hood.push([x, z])
  }
  slab(stone, front, hood, AC.map((c) => arch(c, 0.55, 13.6, ZS + 0.05, seg)), PD, 0.05, true, -1.1)
  slab(brick, front, rect(-B1, B1, BELF - 0.05, 18.7), [hood], PD, 0, false)
  for (const c of AC) {
    face(copper, front, rect(c - 0.6, c + 0.6, 13.55, 14.95), -1.05); face(slate, front, rect(c - 0.6, c + 0.6, 14.95, 16.2), -1.05)
    const bell = (y: number, z: number, r: number) => lathe(slate, [[r, z], [r * 0.72, z + r * 0.45], [r * 0.55, z + r * 1.2], [0, z + r * 1.6]], detail ? 12 : 8, [F - 0.2, C + y])
    if (c < 0 && detail) { bell(c, 13.75, 0.27); for (const e of [-1, 0, 1]) bell(c + e * 0.32, 14.65, 0.15) } else bell(c, c ? 14.3 : 14.1, c ? 0.4 : 0.48)
    if (detail) beam(slate, [F - 0.2, C + c - 0.55, 14.97], [F - 0.2, C + c + 0.55, 14.97], 0.1)
  }
  if (detail) for (const c of [-2.75, -1.25, -0.75, 0.75, 1.25, 2.75])
    lathe(stone, [[0.13, 13.6], [0.13, 13.8], [0.08, 13.9], [0.12, 14.2], [0.08, 14.5], [0.13, 14.6], [0.08, 14.7], [0.12, 15], [0.08, 15.3], [0.15, 15.4], [0.15, 15.55]], 8, [F + 0.12, C + c])
  // red moulded courses under and over the arches
  boss(brick, front, -B1, B1, BELF - 0.35, BELF, 0.14, PD)
  if (detail) for (let i = 0; i < 22; i++) { const c = -B1 + ((i + 0.5) * 2 * B1) / 22; boss(brick, front, c - 0.08, c + 0.08, BELF - 0.5, BELF - 0.35, 0.08, PD) }
  for (const s of [-1, 1]) {
    const [a, b] = s > 0 ? [0.98, 2.95] : [-2.95, -0.98]
    boss(brick, front, a, b, 17.65, 17.95, 0.16)
    if (detail) for (let i = 0; i < 7; i++) { const c = a + ((i + 0.5) * (b - a)) / 7; boss(brick, front, c - 0.08, c + 0.08, 17.4, 17.65, 0.1) }
  }
  if (detail) for (const [c, z] of [[0, 17.45], [0, 18.1], [-0.42, 17.78], [0.42, 17.78], [-1.25, 17.15], [1.25, 17.15]]) face(stone, front, [[c, z - 0.22], [c + 0.24, z], [c, z + 0.22], [c - 0.24, z]], 0.03)

  // --- Tower block and its stepped top ---
  const TW = 4.65, MW = 1.75
  for (const [w, a, b] of [[left(C - TW), TB, F], [right(C + TW), -F, -TB]] as [Wall, number, number][]) striped(w, rect(a, b, 15.8, 18.7))
  striped(back(TB), rect(-TW, TW, 16, 18.7))
  const co = 0.36
  for (const s of [-1, 1]) {
    const [a, b] = s > 0 ? [MW, TW] : [-TW, -MW]
    cornice(front, a, b, 18.65, TOW - 18.65, co, slate); cornice(back(TB), a, b, 18.65, TOW - 18.65, co, slate)
    // copper roof up to the drum's foot
    const y0 = C + s * MW, y1 = C + s * (TW + co), yc = C + s * SIDE
    const lo: XY[] = s > 0 ? [[TB - co, y0], [F + co, y0], [F + co, y1], [TB - co, y1]] : [[TB - co, y1], [F + co, y1], [F + co, y0], [TB - co, y0]]
    const h = 0.95, hi: XY[] = [[DX - h, yc - h], [DX + h, yc - h], [DX + h, yc + h], [DX - h, yc + h]]
    const mid = lo.map(([x, y], i) => [x + (hi[i][0] - x) * 0.6, y + (hi[i][1] - y) * 0.6] as XY)
    const R = (q: XY[], z: number) => q.map(([x, y]) => [x, y, z] as V3)
    copper.loft([R(lo, TOW), R(mid, TOW + 0.4), R(hi, TOW + 1.05)])
  }
  cornice(left(C - TW), TB, F, 18.65, TOW - 18.65, co, slate); cornice(right(C + TW), -F, -TB, 18.65, TOW - 18.65, co, slate)
  // middle block, its corner caps, and the octagon
  striped(front, rect(-MW, MW, 18.7, 20.2)); striped(back(TB), rect(-MW, MW, 18.7, 20.2))
  striped(left(C - MW), rect(TB, F, 19.3, 20.2)); striped(right(C + MW), rect(-F, -TB, 19.3, 20.2))
  flat(copper, [[TB, C - MW], [F, C - MW], [F, C + MW], [TB, C + MW]], 20.2)
  for (const x of [TB + 0.31, F - 0.31]) for (const s of [-1, 1]) box(slate, [x, C + s * (MW - 0.31), 20.48], 0.59, 0.59, 0.28, 0, copper)
  const O8 = Math.PI / 8, R8 = 1 / Math.cos(O8)
  lathe(brick, [[1.55 * R8, 20.2], [1.55 * R8, 22]], 8, [DX, C], O8, false)
  striped(front, rect(-0.85, 0.85, 20.2, 22.12), 0.08); rim(brick, front, rect(-0.85, 0.85, 20.2, 22.12), -0.3, 0.08)
  // the picture of St Alexander Nevsky over the arches
  slab(stone, front, rect(-0.9, 0.9, 18.75, 20.7), [rect(-0.66, 0.66, 18.98, 20.45)], 0, 0.24)
  face(gold, front, rect(-0.66, 0.66, 18.98, 20.45), 0.09); face(stone, front, rect(-0.55, 0.55, 19.09, 20.34), 0.13)
  face(slate, front, [[-0.17, 19.2], [0.17, 19.2], [0.2, 19.7], [0.08, 19.95], [-0.08, 19.95], [-0.2, 19.7]], 0.17)
  if (detail) { face(gold, front, Array.from({ length: 8 }, (_, k) => [0.12 * Math.cos((k * Math.PI) / 4), 20.12 + 0.12 * Math.sin((k * Math.PI) / 4)] as XY), 0.17); boss(slate, front, -0.75, 0.75, 20.45, 20.62, 0.34, 0.24) }
  for (const s of [-1, 1]) {
    boss(stone, front, s * 0.8 - 0.14, s * 0.8 + 0.14, 17.4, 18.75, 0.24)
    // red turned colonnettes on the corners
    if (detail) for (const [y, z] of [[TW, 16.95], [MW, 19.35]]) lathe(brick, [[0.16, z], [0.16, z + 0.15], [0.09, z + 0.25], [0.15, z + 0.45], [0.09, z + 0.65], [0.15, z + 0.85], [0, z + 0.9]], 8, [F + 0.03, C + s * (y + 0.03)])
  }

  // --- Drums, gilded onions and crosses ---
  const dome = (y: number, k: 0 | 1) => {
    const c: XY = [DX, y], n = detail ? 24 : 12
    // z of: skirt foot, ring, drum top, dome foot, collar, cross top; radii of skirt, drum, dome
    const [z0, z1, z2, z3, z4, z5, rs, rd, R] = k ? [22, 24.55, 26.45, 26.88, 31.1, 34.4, 1.75, 0.92, 1.76] : [20.35, 21.7, 23.2, 23.55, 26.95, 30.3, 1.08, 0.75, 1.4]
    if (k) {
      lathe(slate, [[1.5 * R8, 21.95], [2 * R8, 22.35], [2 * R8, 22.75], [rs * R8, 22.95], [1.5 * R8, 23.55]], 8, c, O8, false)
      flat(slate, Array.from({ length: 8 }, (_, i) => [c[0] + 1.5 * R8 * Math.cos(O8 + (i * Math.PI) / 4), c[1] + 1.5 * R8 * Math.sin(O8 + (i * Math.PI) / 4)] as XY), 23.55)
      lathe(slate, [[1.5, 23.55], [1.4, 23.85], [1.12, 24.35], [1.2, 24.4], [1.2, z1], [rd, z1 + 0.1]], n, c)
      if (detail) for (let i = 0; i < 8; i++) for (const e of [-0.5, 0, 0.5]) { const t = (i * Math.PI) / 4, u: V3 = [Math.cos(t), Math.sin(t), 0]; box(slate, [c[0] + 1.75 * u[0] - e * u[1], c[1] + 1.75 * u[1] + e * u[0], 22.12], 0.18, 0.1, 0.13, t, null) }
    } else {
      lathe(copper, [[0.95 * R8, 20.2], [0.95 * R8, 20.55]], 8, c, O8, false)
      lathe(slate, [[1.12, 20.25], [rs, 20.65], [0.88, 21.45], [0.94, 21.5], [0.94, z1], [rd, z1 + 0.08]], n, c)
    }
    lathe(slate, [[rd, z1 + 0.08], [rd, z2 - 0.1], [rd + 0.16, z2], [rd + 0.16, z3 - 0.12]], n, c)
    // eight colonnettes carrying small arches round the drum
    const m = 8
    for (let i = 0; i < m; i++) {
      const t = O8 + (i * 2 * Math.PI) / m, q: XY = [c[0] + (rd + 0.05) * Math.cos(t), c[1] + (rd + 0.05) * Math.sin(t)]
      const h = z2 - z1
      lathe(slate, detail ? [[0.15, z1], [0.15, z1 + 0.15], [0.09, z1 + 0.25], [0.12, z1 + h * 0.35], [0.09, z1 + h * 0.55], [0.17, z1 + h * 0.68], [0.17, z1 + h * 0.78]] : [[0.14, z1], [0.14, z1 + h * 0.75]], detail ? 8 : 4, q)
      if (detail) {
        const a = (i * 2 * Math.PI) / m, half = Math.PI / m
        for (let j = 0; j < 4; j++) {
          const P = (f: number): V3 => { const g = a + half * (2 * f - 1) * 0.94; return [c[0] + (rd + 0.07) * Math.cos(g), c[1] + (rd + 0.07) * Math.sin(g), z1 + h * 0.76 + h * 0.2 * Math.sin(Math.PI * f)] }
          beam(slate, P(j / 4), P((j + 1) / 4), 0.13)
        }
        // shell lunettes on the skirt
        const rr = k ? 1.36 : 1.03, zz = k ? 23.8 : 20.85, nn: V3 = [Math.cos(a), Math.sin(a), 0]
        const w: Wall = (s, z, d = 0) => [c[0] + nn[0] * (rr + d) - nn[1] * s, c[1] + nn[1] * (rr + d) + nn[0] * s, z]
        const o = arch(0, k ? 0.42 : 0.33, zz - 0.02, zz, 6)
        slab(slate, w, o, [arch(0, k ? 0.28 : 0.21, zz, zz + 0.02, 6)], -0.25, 0.1)
      }
    }
    const H = z4 - z3
    const prof: XY[] = ([[0.63, 0], [0.74, 0.045], [0.93, 0.14], [1, 0.26], [0.985, 0.34], [0.9, 0.44], [0.73, 0.54], [0.53, 0.64], [0.35, 0.74], [0.235, 0.84], [0.17, 0.94], [0.15, 1]] as XY[])
      .filter((_, i) => detail || ![1, 4, 9].includes(i)).map(([r, z]) => [r * R, z3 + z * H])
    lathe(gold, [[rd + 0.05, z3 - 0.18], [rd + 0.2, z3 - 0.16], ...prof], n, c)
    if (!detail) lathe(gold, [[0.001, z3 - 0.16], [rd + 0.2, z3 - 0.16]].reverse() as XY[], n, c, 0, false)
    const r = 0.17 * R
    lathe(gold, [[0.15 * R, z4], [0.19 * R, z4 + 0.05], [0.1 * R, z4 + 0.13], [0.1 * R, z4 + 0.27], [r * 0.7, z4 + 0.32], [r, z4 + 0.5], [r * 0.7, z4 + 0.68], [0.05, z4 + 0.74]], detail ? 12 : 6, c)
    if (detail) for (let i = 0; i < 16; i++) {
      const t = (i * Math.PI) / 8, w = 0.045
      const P = (q: XY, e: number, o: number): V3 => [c[0] + (q[0] + o) * Math.cos(t) - e * Math.sin(t), c[1] + (q[0] + o) * Math.sin(t) + e * Math.cos(t), q[1]]
      const pr = prof.slice(0, 10)
      for (let j = 0; j < pr.length - 1; j++) {
        gold.quad(P(pr[j], 0, 0.05), P(pr[j + 1], 0, 0.05), P(pr[j + 1], -w, -0.02), P(pr[j], -w, -0.02))
        gold.quad(P(pr[j], w, -0.02), P(pr[j + 1], w, -0.02), P(pr[j + 1], 0, 0.05), P(pr[j], 0, 0.05))
      }
    }
    // cross, its arms along the street
    const zc = z4 + 0.72, L = z5 - zc, bw = detail ? 0.11 : 0.18, arm = 0.23 * L + 0.05, za = zc + L * 0.84
    const cb = (a: V3, b: V3, w = bw) => beam(gold, a, b, w)
    cb([DX, y, zc - 0.05], [DX, y, z5]); cb([DX, y - arm, za], [DX, y + arm, za])
    if (detail) {
      box(gold, [DX, y, zc + 0.12], 0.2, 0.2, 0.06)
      // scrollwork at the cross's foot
      for (const e of [-1, 1]) {
        const s: V3[] = Array.from({ length: 9 }, (_, j) => { const t = (j * Math.PI) / 4; return [DX, y + e * (0.24 + 0.17 * Math.cos(t)), zc + L * 0.36 + 0.24 * Math.sin(t)] })
        for (let j = 0; j < 8; j++) cb(s[j], s[j + 1], 0.06)
      }
      // chains from the arms to the dome's shoulder, with their beads
      for (const e of [-1, 1]) for (const f of [-1, 1]) {
        const t = Math.atan2(e, f * 0.8), q = prof[6], a: V3 = [DX, y + e * arm, za], b: V3 = [c[0] + q[0] * 1.02 * Math.cos(t), c[1] + q[0] * 1.02 * Math.sin(t), q[1]]
        const A = (u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u - 0.16 * Math.sin(Math.PI * u)]
        for (let j = 0; j < 6; j++) { cb(A(j / 6), A((j + 1) / 6), 0.045); if (j) lathe(gold, [[0, A(j / 6)[2] - 0.08], [0.08, A(j / 6)[2]], [0, A(j / 6)[2] + 0.08]], 5, [A(j / 6)[0], A(j / 6)[1]], 0, false) }
      }
    } else box(gold, [DX, y, zc + L * 0.36], 0.06, 0.26, 0.24)
  }
  dome(C, 1); dome(C - SIDE, 0); dome(C + SIDE, 0)

  // --- Nave ---
  const yl = C - HW, yr = C + HW, setIn = 0.3
  for (const [w, sgn] of [[left(yl), 1], [right(yr), -1]] as [Wall, number][]) {
    const o = (a: number, b: number): [number, number] => (sgn > 0 ? [a, b] : [-b, -a])
    // front bay, striped, with its own window
    face(stone, w, rect(...o(TB, F), 0, GRAN)); striped(w, rect(...o(TB, F), GRAN, EAVE - 0.6))
    boss(stone, w, ...o(TB, F + 0.2), 3.75, GRAN, 0.22)
    const c = sgn * 8.7
    slab(stone, w, rect(c - 0.5, c + 0.5, 7.6, 10.2), [rect(c - 0.27, c + 0.27, 7.85, 9.95)], 0, 0.12); face(win, w, rect(c - 0.27, c + 0.27, 7.85, 9.95), 0.04)
    boss(stone, w, ...o(TB, F), 11.2, 11.5, 0.16)
    toward(stone, w(sgn * TB, 0, -setIn), w(sgn * TB, 0, 0), w(sgn * TB, GRAN, 0), w(sgn * TB, GRAN, -setIn), [-1, 0, 0])
    toward(brick, w(sgn * TB, GRAN, -setIn), w(sgn * TB, GRAN, 0), w(sgn * TB, EAVE - 0.1, 0), w(sgn * TB, EAVE - 0.1, -setIn), [-1, 0, 0])
    // the long wall: plain red brick, three tall round-headed windows
    face(stone, w, rect(...o(REAR, TB), 0, GRAN), -setIn)
    boss(stone, w, ...o(REAR, TB), 3.9, GRAN, -setIn + 0.15, -setIn)
    const holes = [-4.6, 0, 4.6].map((q) => arch(sgn * q, 0.75, 7.2, 10.6, seg))
    slab(brick, w, rect(...o(REAR, TB), GRAN, EAVE - 0.5), holes, -setIn - 0.25, -setIn, false)
    for (const h of holes) face(win, w, h, -setIn - 0.25)
    if (detail) {
      for (const q of [-4.6, 0, 4.6]) {
        slab(brick, w, arcBand(sgn * q, 0.75, 1.08, 10.6, seg), [], -setIn, -setIn + 0.12)
        boss(stone, w, sgn * q - 0.95, sgn * q + 0.95, 6.95, 7.2, -setIn + 0.14, -setIn)
      }
      for (let i = 0; i < 18; i++) { const q = sgn * (REAR + 0.5 + i * 0.79); boss(brick, w, q - 0.22, q + 0.22, 12.3, 12.75, -setIn + 0.12, -setIn) }
    }
    cornice(w, ...o(REAR, TB), EAVE - 0.62, 0.55, 0.3, stone, -setIn); cornice(w, ...o(TB, F), EAVE - 0.7, 0.63, 0.34)
    // roof: slate, with the copper strip along the eaves behind the front bay
    const ys = sgn > 0 ? -1 : 1, S = (x: number, s: number, dz = 0): V3 => [x, C + ys * s, roofZ(s) + dz]
    const q4 = (p: Part, x0: number, x1: number, s0: number, s1: number) => (ys < 0 ? p.quad(S(x0, s0), S(x1, s0), S(x1, s1), S(x0, s1)) : p.quad(S(x1, s0), S(x0, s0), S(x0, s1), S(x1, s1)))
    toward(slate, S(REAR - 0.25, 8.62), S(F + 0.1, 8.62), S(F + 0.1, 8.62, -0.16), S(REAR - 0.25, 8.62, -0.16), [0, ys, 0])
    q4(copper, REAR - 0.25, TB, 8.62, 7.9); q4(slate, REAR - 0.25, TB, 7.9, 0); q4(slate, TB, F + 0.1, 8.62, 4.6)
    // small gabled dormers: two on this side, three on the other (OSM, aerial)
    for (const x of ys < 0 ? [3, -1.85] : [3.9, 0.5, -2.8]) {
      const s0 = 4.55, zb = roofZ(s0), zt = zb + 1.15, g = 0.6, st = (RIDGE - zt) / ((RIDGE - EAVE) / 8.6)
      const a: V3 = [x - g, C + ys * s0, zb], b: V3 = [x + g, C + ys * s0, zb], t: V3 = [x, C + ys * s0, zt], k: V3 = [x, C + ys * st, zt]
      if (ys < 0) { slate.tri(a, b, t); slate.tri(b, k, t); slate.tri(a, t, k) } else { slate.tri(b, a, t); slate.tri(b, t, k); slate.tri(a, k, t) }
      const gx = 0.26, m = C + ys * (s0 + 0.05)
      const wq: V3[] = [[x - gx, m, zb + 0.1], [x + gx, m, zb + 0.1], [x, m, zt - 0.35]]
      win.tri(...((ys < 0 ? wq : wq.reverse()) as [V3, V3, V3]))
    }
  }
  beam(slate, [REAR - 0.25, C, RIDGE], [TB, C, RIDGE], 0.22, 0.16)

  // --- The rear: gable, the lower sanctuary under a hipped roof, two low rooms ---
  for (const e of [-1, 1]) { const a = HW - 0.35, b = 8.6; face(stone, back(REAR), [[e * a, EAVE - 0.65], [e * b, EAVE - 0.3], [e * b, roofZ(b)], [e * a, roofZ(a)]], 0.2) }
  face(stone, back(REAR), rect(-HW + 0.3, HW - 0.3, 0, GRAN))
  face(brick, back(REAR), [[-HW + 0.3, GRAN], [HW - 0.3, GRAN], [HW - 0.3, roofZ(HW - 0.3) - 0.02], [0, RIDGE - 0.02], [-HW + 0.3, roofZ(HW - 0.3) - 0.02]])
  {
    const X0 = -11.5, Y0 = -3.7, Y1 = 5, ze = 12.5, zr = 18, ym = (Y0 + Y1) / 2, xh = X0 + 3.4, ov = 0.3
    const w1: [Wall, number, number][] = [[left(Y0), X0, REAR], [right(Y1), -REAR, -X0], [(s, z, d = 0) => [X0 - d, ym - s, z], -(Y1 - Y0) / 2, (Y1 - Y0) / 2]]
    for (const [w, a, b] of w1) {
      face(stone, w, rect(a, b, 0, GRAN)); face(brick, w, rect(a, b, GRAN, ze))
      boss(stone, w, a - 0.2, b + 0.2, ze - 0.4, ze, 0.22)
    }
    const a: V3 = [X0 - ov, Y0 - ov, ze], b: V3 = [REAR, Y0 - ov, ze], c: V3 = [REAR, Y1 + ov, ze], d: V3 = [X0 - ov, Y1 + ov, ze], e: V3 = [xh, ym, zr], f: V3 = [REAR, ym, zr]
    slate.quad(a, b, f, e); slate.quad(c, d, e, f); slate.tri(d, a, e)
    const low = (x0: number, y0: number, y1: number, p: Part, s: number) => {
      const w: [Wall, number, number][] = [[s < 0 ? left(y0) : right(y1), s < 0 ? x0 : -REAR, s < 0 ? REAR : -x0], [(q, z, dd = 0) => [x0 - dd, (y0 + y1) / 2 - q, z], -(y1 - y0) / 2, (y1 - y0) / 2]]
      for (const [ww, i, j] of w) {
        face(stone, ww, rect(i, j, 0, 1)); face(brick, ww, rect(i, j, 1, 7)); boss(stone, ww, i, j, 6.7, 7, 0.15)
      }
      const yo = s < 0 ? y0 - 0.2 : y1 + 0.2, yi = s < 0 ? y1 : y0, A: V3 = [x0 - 0.2, yo, 7], B: V3 = [REAR, yo, 7], G: V3 = [REAR, yi, 8.5], H: V3 = [x0 - 0.2, yi, 8.5]
      if (s < 0) { p.quad(A, B, G, H); p.tri([x0 - 0.2, yi, 7], A, H) } else { p.quad(B, A, H, G); p.tri(A, [x0 - 0.2, yi, 7], H) }
    }
    low(-11.5, -6.6, -3.7, copper, -1); low(-11, 5, 7.3, slate, 1)
  }

  // --- The entrance wing beside the front: two portal arches under a gallery of four ---
  {
    const X0 = 7.6, Y0 = -11.9, Y1 = -7.9, ym = (Y0 + Y1) / 2, W = Y1 - Y0
    const w: Wall = (s, z, d = 0) => [F - 0.12 + d, ym + s, z]
    const ph = [-0.98, 0.98].map((c) => arch(c, 0.78, 0, 2.5, seg)), gh = [-1.44, -0.48, 0.48, 1.44].map((c) => arch(c, 0.36, 5.05, 6.75, seg))
    slab(stone, w, rect(-W / 2, W / 2, -0.001, GRAN), ph, -0.7, 0, false)
    for (const h of ph) face(slate, w, h, -0.7)
    boss(stone, w, -W / 2, W / 2, 3.85, GRAN, 0.14)
    slab(brick, w, rect(-W / 2, W / 2, GRAN, 8.7), gh, -0.55, 0, false)
    for (const h of gh) face(win, w, h, -0.55)
    // pale arch rings and the stout columns between the openings
    gh.forEach((_, i) => {
      const c = -1.44 + i * 0.96
      slab(stone, w, arcBand(c, 0.36, 0.48, 6.75, seg), [], 0, 0.07)
      if (i < 3) { if (detail) lathe(stone, [[0.17, 5.05], [0.17, 5.2], [0.12, 5.3], [0.18, 5.65], [0.11, 6.1], [0.13, 6.25], [0.19, 6.4], [0.19, 6.75]], 8, [F - 0.1, ym + c + 0.48]); else boss(stone, w, c + 0.35, c + 0.61, 5.05, 6.75, 0.07) }
    })
    if (detail) {
      for (const c of [-0.98, 0.98]) slab(stone, w, arcBand(c, 0.78, 0.96, 2.5, seg), [], 0, 0.1)
      lathe(stone, [[0.3, 0], [0.3, 0.3], [0.2, 0.4], [0.3, 0.8], [0.17, 1.5], [0.2, 1.7], [0.16, 1.8], [0.28, 2.1], [0.28, 2.5]], 10, [F - 0.12, ym])
      for (const c of [-0.98, 0.98]) for (const e of [-0.7, 0]) boss(slate, w, c + e + 0.05, c + e + 0.65, 0.2, 2.3, -0.62, -0.7)
    }
    boss(stone, w, -W / 2, W / 2, 4.95, 5.05, 0.08)
    cornice(w, -W / 2, W / 2 - 0.3, 8.1, 0.62, 0.3)
    const wr = back(X0), wl = left(Y0)
    for (const [q, a, b] of [[wr, C - Y1, C - Y0], [wl, X0, F - 0.12]] as [Wall, number, number][]) { face(stone, q, rect(a, b, 0, GRAN)); face(brick, q, rect(a, b, GRAN, 8.7)) }
    const xm = (X0 + F) / 2, zt = 10.3
    face(brick, wl, [[X0, 8.7], [F - 0.12, 8.7], [xm, zt - 0.05]])
    copper.quad([F + 0.25, Y0 - 0.1, 8.7], [F + 0.25, Y1, 8.7], [xm, Y1, zt], [xm, Y0 - 0.1, zt]); copper.quad([X0 - 0.2, Y1, 8.7], [X0 - 0.2, Y0 - 0.1, 8.7], [xm, Y0 - 0.1, zt], [xm, Y1, zt])
  }

  const M = (n: string, c: number, x: Partial<MaterialSpec> = {}) => ({ ...finish(`nevsky-${n}`, c), ...x })
  return [
    { part: brick, material: M('brick', 0xb4583f) },
    { part: stone, material: M('stone', 0xb9b3a2) },
    { part: slate, material: M('slate', 0x4a4b52) },
    { part: gold, material: M('gilding', 0xf2bf4a, { roughness: 0.25, metal: 1 }) },
    { part: copper, material: M('copper', 0x8fb5a0) },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail)
  if (process.env.PARTS) console.log(parts.map((q) => `${q.material.name}:${q.part.triangles}`).join(' '))
  const name = 'Alexander Nevsky Church, Copenhagen'
  const glb = writeClosed(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' }, detail)
  const tris = detail ? parts.reduce((n, q) => n + q.part.triangles, 0) : report(name, parts, glb, process.env.PARTS ? 1e6 : 6500)
  if (detail && (tris > 40000 || glb.length > 1.5e6)) throw new Error(`detail over budget: ${tris} ${glb.length}`)
  const out = new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
