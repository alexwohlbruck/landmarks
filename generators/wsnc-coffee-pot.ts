/**
 * The Mickey Coffee Pot (the Salem Coffee Pot), on the green at the north end
 * of Old Salem, South Main Street and Brookstown Avenue, Winston-Salem, NC.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/wsnc-coffee-pot.ts
 *
 * Made in 1858 by the brothers Julius and Samuel Mickey, tinsmiths, as the
 * sign of their shop at South Main and Belews Streets. It moved in 1959 for
 * the interstate and again when Old Salem Road was laid out in the 1960s.
 *
 * Map frame: x east, y north, z up, metres. Built with the spout toward +y
 * and the handle toward -y; the catalog bearing of 18 turns the spout to
 * north-north-east. The origin is the post's centre on the ground. It is an
 * artwork node in OSM (node/1796557510), so it replaces nothing.
 *
 * Position and direction: USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019
 * (2017 flight). The returns between 2.5 and 3.3 m above the ground centre on
 * a point 0.38 m east and 0.80 m south of the OSM node, which is the anchor.
 * Those off the spout and handle lie on a line at about 18 degrees, and the
 * NC OneMap orthophoto shows the lid and spout at the same angle. (In that
 * photo the pot sits 1.2 m to the north-west; the lidar is used.) Photos from
 * 2008 to 2025 all show it on this green.
 *
 * Published sizes: 7 ft 3 in (2.21 m) high and 64 in (1.63 m) across at most
 * (Clio, https://theclio.com/entry/116265); 16 ft (4.88 m) round, so 1.55 m
 * across (https://fmoran.com/cofftxt.html); 9 ft 4 in (2.84 m) on an old
 * postcard (https://www.hmdb.org/m.asp?m=54264); about 12 ft with its post,
 * silver paint on metal and wood (DocSouth,
 * https://docsouth.unc.edu/commland/monument/478/). They agree if 7 ft 3 in is
 * the body up to the lid's seam and 9 ft 4 in the whole pot, which is what the
 * photos' proportions give at the width used here, 1.58 m: body 2.26, lid
 * 0.48, knob 0.10.
 * Measured: the knob's top 4.92 m above the ground in the lidar, 4.95 here;
 * handle top 4.5 and spout top 4.35 (lidar).
 * Measured in photos, scaled by the 1.58 m base: the pot's underside 2.12 m
 * up, post 0.2 m thick, drum 0.4 m, footing 0.68 m square and 0.35 m high,
 * plaque 0.46 x 0.25 m, seven tin sheets (seams about 52 degrees apart), and
 * the outlines of the spout and handle.
 * Estimated: the widths of the spout (0.2 m) and the strap (0.2 m), seen only
 * at a slant; the plaque's direction, east to Main Street; the footing's turn.
 *
 * Photos (evidence, all Wikimedia Commons):
 *  - Mickey_Coffee_Pot,_Winston-Salem,_2025-03-01.jpg, -1.jpg and -2.jpg,
 *    Cbaile19, CC0: side, back and spout side, close up;
 *  - Plaque,_Mickey_Coffee_Pot,_Winston-Salem,_2025-03-01.jpg, Cbaile19, CC0;
 *  - Old_Salem_October_2022_3_(The_Coffee_Pot).jpg, Michael Barera,
 *    CC BY-SA 4.0: nearly level, from the east;
 *  - The_Coffee_pot_in_Winston-Salem_(2325952270).jpg, Philip Matarese,
 *    CC BY 2.0: the whole post and footing;
 *  - Winston-Salem_Coffee_Pot.jpg, Raymundmitchell, CC0: the west side;
 *  - Old-salem-coffee-pot_north-carolina_us_-_51622696829.jpg, _Explanders,
 *    CC BY 2.0: from below, with the board bottom.
 *
 * Finish: silver paint, so matte rather than bare metal. Night: no open night
 * photo was found and no fitting shows, so nothing is lit.
 * Left out: dents, rust, rivets and lettering (too fine), the pot's slight
 * lean, and the flower bed round the footing, which is ground.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const TIN = finish('silver-tin', 0xc9ced2, 0.5)
const SEAM = finish('tin-seam', 0xaab1b7, 0.6)
const POST = finish('post-steel', 0xa7aeb2, 0.7)
const FOOTING = finish('footing-concrete', 0xc3c3bd)
const WOOD = finish('board-bottom', 0x9c8468)
const BRONZE = finish('plaque-bronze', 0x5d6164, 0.6)

const D = 1.58 // width at the base
const Z0 = 2.12 // underside of the pot
const BODY = 2.26, LID = 0.48
const R0 = D / 2, R1 = 0.3
/** Body radius at a height above the pot's base. */
const rAt = (h: number) => R0 + ((R1 - R0) * h) / BODY

type P2 = [number, number] // y (outward), z

function build(detail: boolean) {
  const tin = new Part(), seam = new Part(), post = new Part(), footing = new Part(), wood = new Part(), bronze = new Part()
  const N = detail ? 42 : 21

  const ring = (r: number, z: number, n: number): V3[] =>
    Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n), z])

  /** Smooth surface of revolution about z between two radii. */
  const cone = (p: Part, r0: number, z0: number, r1: number, z1: number, n: number) => {
    const slope = r0 - r1, h = z1 - z0, l = Math.hypot(slope, h)
    const at = (r: number, z: number, i: number): V3 => {
      const a = (2 * Math.PI * i) / n
      return [r * Math.cos(a), r * Math.sin(a), z]
    }
    const nrm = (i: number): V3 => {
      const a = (2 * Math.PI * i) / n
      return [(h * Math.cos(a)) / l, (h * Math.sin(a)) / l, slope / l]
    }
    for (let i = 0; i < n; i++) {
      const j = i + 1, a = at(r0, z0, i), b = at(r0, z0, j), c = at(r1, z1, j), d = at(r1, z1, i)
      if (r0 > 0) p.tri(a, b, c, undefined, undefined, undefined, [nrm(i), nrm(j), nrm(j)])
      if (r1 > 0) p.tri(a, c, d, undefined, undefined, undefined, [nrm(i), nrm(j), nrm(i)])
      if (r0 <= 0) p.tri(a, c, d, undefined, undefined, undefined, [nrm(i), nrm(j), nrm(i)])
    }
  }
  /** Flat annulus facing up or down. */
  const annulus = (p: Part, r0: number, r1: number, z: number, up: boolean, n: number) => {
    const a = ring(r0, z, n), b = ring(r1, z, n)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (up) p.quad(a[i], b[i], b[j], a[j])
      else p.quad(a[i], a[j], b[j], b[i])
    }
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    p.loft([r(z0), r(z1)])
    p.cap(r(z1), true)
    p.cap(r(z0), false)
  }
  /**
   * A band across x between two edges in the y-z plane. `a` is on the left of
   * the direction of travel and `b` on the right; `w` is its half width.
   */
  const band = (p: Part, a: P2[], b: P2[], w: number[], caps = true) => {
    const P = (q: P2, x: number): V3 => [x, q[0], q[1]]
    const normals = (e: P2[], s: number) => e.map((_, i): V3 => {
      const u = e[Math.max(0, i - 1)], v = e[Math.min(e.length - 1, i + 1)], l = Math.hypot(v[0] - u[0], v[1] - u[1])
      return [0, (-s * (v[1] - u[1])) / l, (s * (v[0] - u[0])) / l]
    })
    const na = normals(a, 1), nb = normals(b, -1)
    for (let i = 0; i < a.length - 1; i++) {
      const k = i + 1
      for (const [e, n] of [[a, na], [b, nb]] as [P2[], V3[]][]) {
        const q = [P(e[i], -w[i]), P(e[i], w[i]), P(e[k], w[k]), P(e[k], -w[k])]
        p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[i], n[i], n[k]])
        p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[i], n[k], n[k]])
      }
      for (const s of [1, -1]) {
        const o: V3 = [s, 0, 0], q = [P(a[i], s * w[i]), P(b[i], s * w[i]), P(b[k], s * w[k]), P(a[k], s * w[k])]
        p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [o, o, o])
        p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [o, o, o])
      }
    }
    if (!caps) return
    for (const [i, k] of [[0, 1], [a.length - 1, a.length - 2]]) {
      const l = Math.hypot(a[i][0] - a[k][0], a[i][1] - a[k][1]), o: V3 = [0, (a[i][0] - a[k][0]) / l, (a[i][1] - a[k][1]) / l]
      const q = [P(a[i], -w[i]), P(a[i], w[i]), P(b[i], w[i]), P(b[i], -w[i])]
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [o, o, o])
      p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [o, o, o])
    }
  }
  /** A strap of a given thickness along a path. */
  const strap = (p: Part, path: P2[], t: number, w: number) => {
    const off = (s: number) => path.map((q, i): P2 => {
      const u = path[Math.max(0, i - 1)], v = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(v[0] - u[0], v[1] - u[1])
      return [q[0] - (s * t * (v[1] - u[1])) / l / 2, q[1] + (s * t * (v[0] - u[0])) / l / 2]
    })
    band(p, off(1), off(-1), path.map(() => w / 2))
  }

  // The body, its lid and the boards that close the bottom.
  const lidZ = Z0 + BODY
  cone(tin, R0, Z0, R1, lidZ, N)
  annulus(tin, R0 - 0.05, R0, Z0, false, N)
  wood.cap(ring(R0 - 0.05, Z0 + (detail ? 0.03 : 0), N), false)
  if (detail) {
    // The rim's inner face, round the recessed boards.
    const a = ring(R0 - 0.05, Z0, N), b = ring(R0 - 0.05, Z0 + 0.03, N)
    for (let i = 0; i < N; i++) tin.quad(a[(i + 1) % N], a[i], b[i], b[(i + 1) % N])
  }
  // The lid sits over the body, with a dark line at the seam.
  const lip = 0.022
  cone(seam, R1 + lip, lidZ - 0.035, R1 + lip, lidZ, N)
  annulus(seam, R1, R1 + lip, lidZ - 0.035, false, N)
  cone(tin, R1 + lip, lidZ, 0.028, lidZ + LID, N)
  tin.cap(ring(0.028, lidZ + LID, N), true)
  // The knob, a ring of tin standing on the point.
  {
    const c = lidZ + LID + 0.045, r = 0.055, n = detail ? 14 : 8, w = 0.035
    const at = (rr: number, i: number): P2 => [rr * Math.sin((2 * Math.PI * i) / n), c + rr * Math.cos((2 * Math.PI * i) / n)]
    const idx = Array.from({ length: n + 1 }, (_, i) => i)
    band(tin, idx.map((i) => at(r, i)), idx.map((i) => at(detail ? 0.03 : 0.004, i)), idx.map(() => w), false)
  }

  // The bead above the rim, and the folded seams between the seven sheets.
  if (detail) {
    const h = 0.12, r = rAt(h)
    cone(seam, r + 0.002, Z0 + h - 0.015, r + 0.014, Z0 + h, N)
    cone(seam, r + 0.014, Z0 + h, rAt(h + 0.015), Z0 + h + 0.015, N)
    for (let i = 0; i < 7; i++) {
      const a = Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / 7, u: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-u[1], u[0], 0]
      const pt = (r: number, s: number, z: number): V3 => [u[0] * r + t[0] * s, u[1] * r + t[1] * s, z]
      const z0 = Z0 + h + 0.015, z1 = lidZ - 0.035, r0 = rAt(h + 0.015), r1 = rAt(BODY - 0.035), g = 0.012, o = 0.012
      seam.quad(pt(r0 + o, 0, z0), pt(r0 - 0.004, g, z0), pt(r1 - 0.004, g, z1), pt(r1 + o, 0, z1))
      seam.quad(pt(r0 - 0.004, -g, z0), pt(r0 + o, 0, z0), pt(r1 + o, 0, z1), pt(r1 - 0.004, -g, z1))
    }
  }

  // The spout: a square-cut goose neck, elbow at the bottom, notched mouth.
  // Upper edge and lower edge from the root, in base widths.
  const up: P2[] = [[0.3, 0.755], [0.41, 0.772], [0.452, 0.82], [0.478, 0.915], [0.512, 1.095], [0.548, 1.187], [0.618, 1.292], [0.703, 1.355], [0.789, 1.37], [0.885, 1.341]]
  const dn: P2[] = [[0.3, 0.61], [0.5, 0.632], [0.572, 0.668], [0.594, 0.76], [0.61, 1.065], [0.648, 1.178], [0.712, 1.264], [0.775, 1.291], [0.825, 1.296], [0.872, 1.284]]
  const m = (q: P2): P2 => [q[0] * D, Z0 + q[1] * D]
  const pick = up.map((_, i) => i)
  const a = pick.map((i) => m(up[i])), b = pick.map((i) => m(dn[i]))
  const half = pick.map((i) => 0.1 - 0.0028 * i)
  band(tin, a, b, half, false)
  {
    // The mouth: a dark V cut back between the two lips.
    const e = a.length - 1, w = half[e], A = a[e], B = b[e]
    const back: P2 = [(A[0] + B[0]) / 2 - (detail ? 0.05 : 0), (A[1] + B[1]) / 2]
    if (detail) {
      // Sides run on round the notch: trim them back by drawing it dark.
      for (const s of [1, -1]) {
        const o: V3 = [s, 0, 0], x = s * (w + 0.003)
        bronze.tri([x, A[0], A[1] - 0.012], [x, back[0], back[1]], [x, B[0], B[1] + 0.012], undefined, undefined, undefined, [o, o, o])
      }
    }
    const o: V3 = [0, 1, 0]
    bronze.tri([-w, A[0], A[1]], [w, A[0], A[1]], [w, B[0], B[1]], undefined, undefined, undefined, [o, o, o])
    bronze.tri([-w, A[0], A[1]], [w, B[0], B[1]], [-w, B[0], B[1]], undefined, undefined, undefined, [o, o, o])
  }
  // The flat brace from the body to the spout's neck.
  strap(tin, [[rAt(1.23 * D) - 0.02, Z0 + 1.23 * D], [0.535 * D, Z0 + 1.16 * D]], 0.03, 0.12)

  // The handle: a strap that loops out from the lid's seam and curls back in.
  const hd: P2[] = [[0.17, 1.4], [0.235, 1.435], [0.3, 1.48], [0.362, 1.497], [0.42, 1.478], [0.467, 1.42], [0.492, 1.33], [0.49, 1.21], [0.468, 1.045], [0.443, 0.95], [0.413, 0.912], [0.371, 0.925], [0.332, 0.965], [0.29, 0.95]]
  const hp = detail ? hd : [0, 1, 3, 4, 5, 6, 8, 9, 10, 11, 13].map((i) => hd[i])
  strap(tin, hp.map((q): P2 => [-q[0] * D, Z0 + q[1] * D]), 0.035, 0.2)
  // Its foot, a plate riveted down the body.
  if (detail) {
    const h1 = 0.965 * D, h0 = 0.75 * D
    strap(tin, [[-rAt(h1) - 0.004, Z0 + h1], [-rAt(h0) - 0.004, Z0 + h0]], 0.03, 0.2)
  }

  // Post, drum and footing.
  const n = detail ? 20 : 10, top = Z0 + (detail ? 0.03 : 0)
  box(footing, -0.34, 0.34, -0.34, 0.34, 0, 0.35)
  cone(post, 0.205, 0.35, 0.205, 0.93, n)
  post.cap(ring(0.205, 0.93, n), true)
  cone(post, 0.1, 0.93, 0.1, top, n)
  if (detail) box(post, -0.13, 0.13, -0.13, 0.13, Z0 - 0.11, top)

  // The bronze plaque, clamped to the post, facing east to Main Street.
  // The frame is turned 18 degrees, so east is 18 degrees anticlockwise of +x.
  {
    const t = (18 * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t)
    const turn = (p: V3): V3 => [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]
    const z0 = 1.23, z1 = 1.48
    const r = (z: number) => ([[0.1, -0.23, z], [0.14, -0.23, z], [0.14, 0.23, z], [0.1, 0.23, z]] as V3[]).map(turn)
    bronze.loft([r(z0), r(z1)])
    bronze.cap(r(z1), true)
    bronze.cap(r(z0), false)
    if (detail) for (const z of [1.26, 1.42]) {
      cone(post, 0.12, z, 0.12, z + 0.03, n)
      annulus(post, 0.1, 0.12, z + 0.03, true, n)
      annulus(post, 0.1, 0.12, z, false, n)
    }
  }

  return [
    { part: tin, material: TIN },
    { part: seam, material: SEAM },
    { part: post, material: POST },
    { part: footing, material: FOOTING },
    { part: wood, material: WOOD },
    { part: bronze, material: BRONZE },
  ]
}

for (const [detail, cap] of [[false, 5000], [true, 40000]] as [boolean, number][]) {
  const list = build(detail)
  const tris = list.reduce((s, p) => s + p.part.triangles, 0)
  if (tris > cap) throw new Error(`over budget: ${tris} triangles`)
  const glb = writeGlb('Mickey Coffee Pot', list, {
    title: 'The Mickey Coffee Pot',
    artist: 'Julius and Samuel Mickey',
    license: 'CC0-1.0',
    source: 'generators/wsnc-coffee-pot.ts',
  })
  const out = new URL(`../models/wsnc-coffee-pot${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
