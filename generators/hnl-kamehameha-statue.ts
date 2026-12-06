/**
 * The King Kamehameha I statue, before Aliʻiōlani Hale on South King
 * Street, Honolulu: Thomas Ridgeway Gould's bronze (modelled in Florence,
 * this second casting unveiled in 1883), dark patinated with gilded
 * feather cloak, helmet and sash, on a white pedestal with four partly
 * gilt bronze relief panels. Procedural, CC0-1.0, no textures.
 *   bun generators/hnl-kamehameha-statue.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 235.6 (the
 * axis of Aliʻiōlani Hale, which the statue stands on and faces away
 * from): the figure faces -y, north-east up the lawn to King Street and
 * ʻIolani Palace; his right (raised) arm is to -x. Origin: OSM
 * node/1557641236 (King Kamehameha I statue, wikidata Q6356556),
 * -157.85967, 21.30572. OSM maps no building here, so the model replaces
 * nothing. It stands about 60 m in front of the Aliʻiōlani Hale model and
 * touches none of it.
 *
 * Evidence
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid. The
 *   figure shows as a 1.5 m-wide column of returns peaking 5.5 m above the
 *   lawn, the pedestal's shoulders 2.2-2.5 m, the steps 0.2-0.5 m, all
 *   3.6 m east and 1.6 m south of the node; the same offset separates the
 *   lidar from the OSM outline of Aliʻiōlani Hale, so the node is kept.
 *   The older USGS 2012 cloud agrees but is too sparse to read.
 * - Published: Historical Marker Database (hmdb.org m=13581): the figure
 *   about 8.5 ft (2.6 m) on a base of about 10 ft (3 m); Wikipedia "Statue
 *   of Kamehameha I (Honolulu)": a dark brown chemical patina with gilded
 *   garments; four partial-gilt bas-relief panels on the plinth (Cook's
 *   arrival, the warrior fending off spears, the war fleet off Kohala, the
 *   Law of the Splintered Paddle).
 * - Heights and widths scaled from the frontal photo s1 (Schulenburg) by
 *   the lidar top, so estimated within about 10 cm: two grey granite steps
 *   to 0.19 and 0.42 m (3.2 and 2.7 m square); the white base block with a
 *   flared foot to 1.15 m (2.0 m); the die with the panels to 2.29 m
 *   (1.48 m square, panels 0.76 x 0.78 m); its cornice to 2.41 m; the
 *   fluted white drum (1.04 m across) to 3.0 m; the bronze ring lettered
 *   KAMEHAMEHA I (0.8 m across) to 3.16 m; the figure from 3.16 to the
 *   helmet crest at 5.6 m, the spear's head about 0.4 m higher.
 * - Pose (s1, f1, f2, j1): standing frontally, weight a little on his
 *   right leg, the left foot slightly forward; the right arm raised
 *   forward and out, about 35 degrees over the horizontal, the open palm
 *   up and out; the left hand holding the upright spear by his side at
 *   chest height; the gilded ʻahu ʻula (feather cloak) over both shoulders
 *   and down the back almost to the ankles, its front end crossing his
 *   left chest; the gilded mahiole (crested helmet); the gilded sash (the
 *   Sash of Liloa) as a broad belt with a front flap to mid thigh; bare
 *   arms and legs in dark bronze.
 * - Colours from the photos: gold #d1a640 (gilt in sun), bronze lifted from
 *   near black to #55473a so the limbs read at map lighting, the pedestal
 *   painted white #efece4, the steps grey granite #9a9790.
 * - The low model widens the cloak by 15% and thickens the spear so the
 *   gold reads at zoom 16; the detail model is to the photos.
 * - Night: the statue is floodlit; bronze, gold and pedestal carry
 *   `_FLOODLIGHT`, the front faces most.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - s1 "Kamehameha statue in front of Aliʻiolani Hale (2024)-L1004927.jpg",
 *   Frank Schulenburg, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Kamehameha_statue_in_front_of_Ali%CA%BBiolani_Hale_(2024)-L1004927.jpg
 * - f1, f2 "Kamehameha I Statue - Honolulu 01.jpg", "... 02.jpg",
 *   Farragutful, CC BY-SA 4.0 (from the front-left and front-right).
 *   https://commons.wikimedia.org/wiki/File:Kamehameha_I_Statue_-_Honolulu_01.jpg
 * - j1 "Kamehameha I full 5111.jpg", J JMesserly, CC BY-SA 3.0.
 *   https://commons.wikimedia.org/wiki/File:Kamehameha_I_full_5111.jpg
 * - c1 "Kamehameha I Statue.jpg", Coolcaesar, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Kamehameha_I_Statue.jpg
 * - b1 "King Kamehameha I Statue - Honolulu.jpg", Balazs Barnucz, CC BY-SA 3.0.
 *   https://commons.wikimedia.org/wiki/File:King_Kamehameha_I_Statue_-_Honolulu.jpg
 * - p1 "King Kamehameha 1 Statue (15720583271).jpg", Prayitno, CC BY 2.0.
 *   https://commons.wikimedia.org/wiki/File:King_Kamehameha_1_Statue_(15720583271).jpg
 * - t1 "Kamehameha I. - panoramio.jpg", Thomas Tunsch, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Kamehameha_I._-_panoramio.jpg
 *
 * Doubts: the back of the figure and pedestal is seen only obliquely
 * (f1, f2); the cloak's fall behind is drawn as one smooth shell. The
 * relief scenes and the ring's lettering are left out (panels drawn as
 * bronze with their gilt upper half, as the photos read at a distance).
 * The figure's height rests on the lidar top and the photo, not on a
 * measured drawing; the marker's 8.5 ft would put the crest 0.15 m higher.
 */
import { Part, addGltfTriangles, cross, sub, len, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'

const ID = 'hnl-kamehameha-statue'
const ANCHOR: [number, number] = [21.30572, -157.85967]
const BEARING = 235.6
const TAU = Math.PI * 2
const unit = (v: V3): V3 => v.map((n) => n / (len(v) || 1)) as V3
const plus = (a: V3, b: V3): V3 => a.map((n, i) => n + b[i]) as V3
const scale = (a: V3, s: number): V3 => a.map((n) => n * s) as V3

type Mat = { white: Part; granite: Part; bronze: Part; gold: Part }

// ------------------------------------------------------------------ helpers (after nyc-duffy-square-statues.ts)
function smooth(target: Part, build: (p: Part) => void, crease = 70) {
  const p = new Part()
  build(p)
  addGltfTriangles(target, new Float32Array(p.pos), Uint32Array.from({ length: p.pos.length / 3 }, (_, i) => i), { creaseDegrees: crease })
}
function oval(c: V3, rx: number, ry: number, n = 12): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) / n) * TAU
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a), c[2]]
  })
}
/** A closed loft of horizontal rings, rows of [z, rx, ry, cx, cy]. */
function body(p: Part, rows: number[][], n = 12) {
  smooth(p, (mesh) => {
    const rings = rows.map(([z, rx, ry, cx = 0, cy = 0]) => oval([cx, cy, z], rx, ry, n))
    mesh.loft(rings)
    mesh.cap(rings[0], false)
    mesh.cap(rings[rings.length - 1], true)
  })
}
function ellipsoid(p: Part, c: V3, r: V3, n = 10, rows = 6) {
  smooth(p, (mesh) => {
    const rings = Array.from({ length: rows + 1 }, (_, j) => {
      const a = -Math.PI / 2 + (j / rows) * Math.PI
      const k = j === 0 || j === rows ? 0 : Math.cos(a)
      return oval([c[0], c[1], c[2] + r[2] * Math.sin(a)], r[0] * k, r[1] * k, n)
    })
    mesh.loft(rings)
  }, 80)
}
/** A rounded tapered limb along a path. */
function tube(p: Part, path: V3[], widths: number[], sides = 8) {
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  smooth(p, (mesh) => {
    let u: V3 | undefined
    const rings = path.map((c, i) => {
      const axis = unit(sub(path[Math.min(i + 1, path.length - 1)], path[Math.max(0, i - 1)]))
      const ref: V3 = u ?? (Math.abs(axis[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])
      u = unit(sub(ref, scale(axis, dot(ref, axis))))
      const v = cross(axis, u)
      return Array.from({ length: sides }, (_, j) => {
        const a = (j / sides) * TAU
        return plus(c, plus(scale(u!, widths[i] * Math.cos(a)), scale(v, widths[i] * Math.sin(a))))
      })
    })
    mesh.loft(rings)
    mesh.cap(rings[0], false)
    mesh.cap(rings[rings.length - 1], true)
  })
}
/** A square block between z0 and z1, half-sizes hx, hy (optionally tapered to the top). */
function box(p: Part, z0: number, z1: number, hx: number, hy = hx, top: [number, number] = [hx, hy], cx = 0, cy = 0, bottom = false) {
  const r = (a: number, b: number, z: number): V3[] => [[cx - a, cy - b, z], [cx + a, cy - b, z], [cx + a, cy + b, z], [cx - a, cy + b, z]]
  const A = r(hx, hy, z0), B = r(top[0], top[1], z1)
  p.loft([A, B])
  p.cap(B, true)
  if (bottom) p.cap(A, false)
}
/** A thin cloak shell: rows of [z, rx, ry, cy], an arc from a0 round the back to a1, thickness t. */
function shell(p: Part, rows: number[][], a0: number, a1: number, t: number, n: number) {
  smooth(p, (mesh) => {
    const rings = rows.map(([z, rx, ry, cy]) => {
      const out: V3[] = [], inn: V3[] = []
      for (let i = 0; i <= n; i++) {
        const a = a0 + ((a1 - a0) * i) / n
        out.push([rx * Math.cos(a), cy + ry * Math.sin(a), z])
        inn.push([(rx - t) * Math.cos(a), cy + (ry - t) * Math.sin(a), z])
      }
      return [...out, ...inn.reverse()]
    })
    mesh.loft(rings)
  }, 60)
}

// ------------------------------------------------------------------ the pedestal
const Z_STEP1 = 0.19, Z_STEP2 = 0.42, Z_BASE = 1.15, Z_DIE = 2.29, Z_COR = 2.41, Z_DRUM = 3.0, Z0 = 3.16

function pedestal(m: Mat, det: boolean) {
  box(m.granite, 0, Z_STEP1, 1.6, 1.6, [1.6, 1.6], 0, 0)
  box(m.granite, Z_STEP1, Z_STEP2, 1.36)
  // the white base block: flared foot, body, a moulded top
  box(m.white, Z_STEP2, Z_STEP2 + 0.2, 1.05, 1.05, [0.98, 0.98])
  box(m.white, Z_STEP2 + 0.2, Z_BASE - 0.08, 0.98)
  box(m.white, Z_BASE - 0.08, Z_BASE, 0.98, 0.98, [0.86, 0.86])
  // the die, its panels on all four faces, its cornice
  box(m.white, Z_BASE, Z_DIE, 0.74)
  box(m.white, Z_DIE, Z_DIE + 0.05, 0.76, 0.76, [0.8, 0.8])
  box(m.white, Z_DIE + 0.05, Z_COR, 0.8)
  for (let k = 0; k < 4; k++) {
    // a face frame: f is the outward direction, s along the face
    const f: [number, number] = [[0, -1], [1, 0], [0, 1], [-1, 0]][k] as [number, number], s: [number, number] = [-f[1], f[0]]
    const P = (u: number, o: number, z: number): V3 => [f[0] * o + s[0] * u, f[1] * o + s[1] * u, z]
    const quad = (p: Part, u0: number, u1: number, o: number, z0: number, z1: number) => {
      const a = P(u0, o, z0), b = P(u1, o, z0), c = P(u1, o, z1), d = P(u0, o, z1)
      // wind to face outward along f
      const n = cross(sub(b, a), sub(c, a))
      if (n[0] * f[0] + n[1] * f[1] >= 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
    }
    const o = 0.8, zl = 1.33, zm = 1.72, zh = 2.11
    quad(m.bronze, -0.38, 0.38, o, zl, zm)
    quad(m.gold, -0.38, 0.38, o, zm, zh)
    if (det) {
      // the relief's dark masses rising into the gilt sky: a hill or a sail, a palm
      quad(m.bronze, -0.38, 0.05, o + 0.06, zm, zm + 0.12)
      quad(m.bronze, -0.3, -0.24, o + 0.06, zm, zh - 0.08)
      quad(m.bronze, -0.36, -0.16, o + 0.06, zh - 0.16, zh - 0.08)
      quad(m.bronze, 0.12, 0.3, o + 0.06, zm + 0.16, zm + 0.26)
      // a raised white frame round the panel
      for (const [u0, u1, z0, z1] of [[-0.45, 0.45, zl - 0.07, zl], [-0.45, 0.45, zh, zh + 0.07], [-0.45, -0.38, zl, zh], [0.38, 0.45, zl, zh]]) {
        quad(m.white, u0, u1, o + 0.06, z0, z1)
      }
    }
  }
  // the fluted drum with its top moulding, then the bronze ring the figure stands on
  const n = det ? 32 : 12
  if (det) {
    smooth(m.white, (mesh) => {
      const ring = (z: number, fl: boolean): V3[] => Array.from({ length: n }, (_, i) => {
        const a = ((i + 0.5) / n) * TAU, r = fl && i % 2 ? 0.5 : 0.52
        return [r * Math.cos(a), r * Math.sin(a), z]
      })
      mesh.loft([ring(Z_COR, false), ring(Z_COR + 0.08, false), ring(Z_COR + 0.1, true), ring(Z_DRUM - 0.1, true), ring(Z_DRUM - 0.08, false)])
    }, 30)
  } else body(m.white, [[Z_COR, 0.52, 0.52], [Z_DRUM - 0.08, 0.52, 0.52]], n)
  body(m.white, [[Z_DRUM - 0.08, 0.53, 0.53], [Z_DRUM - 0.04, 0.56, 0.56], [Z_DRUM, 0.56, 0.56]], n)
  body(m.bronze, [[Z_DRUM, 0.42, 0.42], [Z0 - 0.02, 0.41, 0.41], [Z0, 0.38, 0.38]], n)
}

// ------------------------------------------------------------------ the figure
function figure(m: Mat, det: boolean) {
  const z0 = Z0, b = m.bronze, g = m.gold
  const s = det ? 12 : 8, t = det ? 8 : 6
  // legs and feet: the left (+x) a little forward
  for (const [x, fy] of [[-0.13, 0.0], [0.13, -0.07]]) {
    ellipsoid(b, [x * 1.08, fy - 0.07, z0 + 0.05], [0.065, 0.14, 0.055], t, 4)
    tube(b, [[x * 1.05, fy, z0 + 0.06], [x, fy * 0.6 - 0.01, z0 + 0.5], [x * 0.95, fy * 0.3, z0 + 0.78], [x * 0.85, 0, z0 + 1.06]], [0.065, 0.088, 0.105, 0.13], t)
  }
  // the torso
  body(b, [
    [z0 + 0.96, 0.22, 0.145],
    [z0 + 1.15, 0.2, 0.135],
    [z0 + 1.42, 0.245, 0.155],
    [z0 + 1.66, 0.3, 0.165],
    [z0 + 1.76, 0.26, 0.135],
    [z0 + 1.83, 0.09, 0.08],
    [z0 + 1.92, 0.07, 0.07],
  ], s)
  ellipsoid(b, [0, -0.01, z0 + 2.06], [0.12, 0.13, 0.155], det ? 12 : 8, det ? 7 : 5)
  // right arm raised forward and out, open hand
  const sh: V3 = [-0.27, 0.0, z0 + 1.7], el: V3 = [-0.47, -0.17, z0 + 1.86], wr: V3 = [-0.6, -0.36, z0 + 2.05]
  tube(b, [sh, el, wr], [0.095, 0.08, 0.055], t)
  ellipsoid(b, [-0.64, -0.43, z0 + 2.12], [0.06, 0.05, 0.11], t, 4)
  if (det) for (const dx of [-0.03, 0.0, 0.03]) tube(b, [[-0.64 + dx, -0.45, z0 + 2.18], [-0.65 + dx * 1.3, -0.48, z0 + 2.27]], [0.015, 0.012], 4)
  // left arm down to the elbow, forearm forward to the spear
  const lsh: V3 = [0.27, 0.01, z0 + 1.7], lel: V3 = [0.37, 0.04, z0 + 1.36], lwr: V3 = [0.4, -0.13, z0 + 1.46]
  tube(b, [lsh, lel, lwr], [0.095, 0.08, 0.055], t)
  ellipsoid(b, [0.41, -0.18, z0 + 1.47], [0.055, 0.06, 0.07], t, 4)
  // the spear, upright beside him, its butt by his left foot
  const SX = 0.43, SY = -0.2, sr = det ? 0.022 : 0.04
  tube(b, [[SX, SY, z0 + 0.02], [SX, SY, z0 + 2.5]], [sr, sr], det ? 6 : 4)
  tube(b, [[SX, SY, z0 + 2.5], [SX, SY, z0 + 2.62], [SX, SY, z0 + 2.78]], [sr * 1.6, sr * 2.0, 0.004], det ? 6 : 4)
  // the gilded cloak: over the shoulders and down the back to the ankles
  const w = det ? 1 : 1.15
  shell(g, [
    [z0 + 0.1, 0.56 * w, 0.38 * w, 0.09],
    [z0 + 0.6, 0.51 * w, 0.34 * w, 0.08],
    [z0 + 1.15, 0.43 * w, 0.27 * w, 0.06],
    [z0 + 1.55, 0.37 * w, 0.21 * w, 0.03],
    [z0 + 1.74, 0.33, 0.19, 0.02],
    [z0 + 1.83, 0.22, 0.13, 0.02],
  ], -1.15, Math.PI + 0.5, det ? 0.035 : 0.05, det ? 16 : 10)
  // its front end across his left chest, and the band across the chest
  body(g, [[z0 + 1.45, 0.27, 0.178], [z0 + 1.67, 0.312, 0.182]], s)
  {
    const pts: V3[] = [[-0.04, -0.175, z0 + 1.42], [0.27, -0.14, z0 + 1.42], [0.3, -0.12, z0 + 1.78], [0.06, -0.165, z0 + 1.8]]
    const o: V3 = [0, -0.035, 0], q = pts.map((p) => plus(p, o))
    g.quad(q[0], q[1], q[2], q[3])
    g.loft([[pts[0], pts[1], pts[2], pts[3]].reverse(), [q[0], q[1], q[2], q[3]].reverse()])
  }
  // the sash: a broad belt and its front flap to mid thigh
  body(g, [[z0 + 0.98, 0.225, 0.155], [z0 + 1.12, 0.215, 0.15]], s)
  box(g, z0 + 0.66, z0 + 1.05, 0.1, 0.03, [0.11, 0.03], 0, -0.165, true)
  body(g, [[z0 + 0.9, 0.22, 0.15], [z0 + 0.94, 0.22, 0.15]], s)
  // the helmet: a gilded cap and its crest, front to back
  ellipsoid(g, [0, 0.0, z0 + 2.15], [0.13, 0.14, 0.11], det ? 12 : 8, 4)
  tube(g, [[0, -0.13, z0 + 2.2], [0, -0.08, z0 + 2.33], [0, 0.02, z0 + 2.38], [0, 0.11, z0 + 2.32], [0, 0.15, z0 + 2.2]], [0.06, 0.07, 0.075, 0.07, 0.06], det ? 8 : 6)
}

function build(det: boolean): Mat {
  const m: Mat = { white: new Part(), granite: new Part(), bronze: new Part(), gold: new Part() }
  pedestal(m, det)
  figure(m, det)
  return m
}

const lit = (base: number) => (_p: V3, n: V3) => Math.min(1, base + 0.4 * Math.max(0, -n[1]) - 0.2 * Math.max(0, n[2]))
function save(det: boolean) {
  const m = build(det)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: m.white, material: { ...finish('kamehameha-pedestal', 0xefece4), floodlight: lit(0.45) } },
    { part: m.granite, material: finish('kamehameha-granite', 0x9a9790) },
    { part: m.bronze, material: { ...finish('kamehameha-bronze', 0x55473a), floodlight: lit(0.5) } },
    { part: m.gold, material: { ...finish('kamehameha-gold', 0xd1a640, 0.5), floodlight: lit(0.6) } },
  ]
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('King Kamehameha I statue', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 0, height: top, anchor: ANCHOR,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: [],
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} / ${glb.length}`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${top.toFixed(2)} m`)
}
if (import.meta.main) { save(false); save(true) }
