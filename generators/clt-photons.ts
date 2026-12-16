/**
 * Photon/s (Ivan Toth Depeña, 2023): two silver "photon" starbursts on tall
 * single stems in the forecourt of Duke Energy Plaza, 525 South Tryon
 * Street, Uptown Charlotte. Original procedural geometry, CC0-1.0. The
 * artwork itself is Depeña's; he is credited as its artist in the catalog.
 *
 *   bun generators/clt-photons.ts
 *
 * Writes models/clt-photons.glb (low) and models/clt-photons.detail.glb.
 *
 * Map frame: x east, y north, z up, metres. The origin is the OSM artwork
 * node/10968050748 ("Photon/s", v3, which since 16 Dec 2026 stands for
 * both pieces at their midpoint); the catalog bearing is 0, so the frame is
 * north up as built. It is not a building in OSM, so the model replaces
 * nothing. The forecourt is level (Mapterhorn reads 0.5 and 0.6 m under the
 * two stems), and y = 0 is the paving. Each stem stands where OSM mapped
 * it before the merge:
 *
 *   node/10968050748 v2: the larger one, 37 ft, nearer Tryon: (-4.05, +4.09)
 *   node/12327899281 v1 (merged away): the smaller one, 32 ft: (+4.06, -4.10)
 *
 * Identity: each is a tall thin silver stem that swells into a smooth
 * organic hub, from which 11 tapering rays burst in every direction, each
 * tipped with a short frosted-acrylic LED rod. The pair, one bigger and one
 * smaller, stand side by side.
 *
 * Evidence:
 *  - Published (Depeña Studio, "Photon/s 2023",
 *    https://depenastudio.com/project/photons-2023-public-art-sculpture-video-facade/,
 *    and press of 2023): two sculptures, 32 ft (9.75 m) and 37 ft (11.28 m)
 *    tall, each with 11 rays, spanning 20 ft (6.1 m) and 30 ft (9.1 m);
 *    LEDs in solid frosted acrylic extrusions at the ray tips. Duke Energy
 *    release, 6 Feb 2023: "illuminated sculptures", the larger "nearly 40
 *    feet tall".
 *  - Photos:
 *    p1 "Duke Energy Plaza Sculptures May 2023.jpg", City Dweller 2,
 *       CC BY-SA 4.0,
 *       https://commons.wikimedia.org/wiki/File:Duke_Energy_Plaza_Sculptures_May_2023.jpg,
 *       both sculptures from the Tryon Street planter, looking roughly east;
 *    p2 a photo by the model's creator (Alex Wohlbruck), shared for this
 *       model, from about the same side in winter, with the hubs sharp
 *       against the sky;
 *    p3 "Duke Energy Plaza outdoor seating November 2023.jpg", City
 *       Dweller 2, CC BY-SA 4.0, the larger one's rays edge-on from Tryon.
 *  - Measured off p1 and p2, scaled by the published heights: the hub sits
 *    at 0.61 of the larger one's height (6.9 m) and 0.66 of the smaller
 *    one's (6.4 m); stems about 0.2 m across, flaring into a hub about
 *    0.9 m across; rays about 0.3 m across at the hub, 0.12 m at the tip;
 *    the frosted tips about 0.5 m long. Each ray's sideways and vertical
 *    reach is read off p1 (p2 agrees within about 0.3 m).
 *  - Estimated: each ray's depth (toward or away from the camera). Both
 *    photos look from nearly the same direction, so depth can't be
 *    triangulated. It is chosen so foreshortened rays get the full length
 *    of their neighbours and the burst fills all directions, as it does
 *    seen in person. The camera direction for p1/p2 (looking 110°, east-
 *    south-east) is estimated from the church and tower behind. The 11th
 *    ray of the larger one, hidden behind its hub in both photos, is
 *    invented pointing away from the camera.
 *  - Not used: Google Street View and commercial aerial imagery (shared in
 *    the request), per docs/evidence.md.
 *
 * Doubts: OSM puts the smaller one about 11.6 m south-east of the larger,
 * so seen from Tryon they would nearly line up, while both photos show them
 * side by side; the nodes are used as mapped. The real base (a flush plate
 * in the paving) shows in no open photo, so the stem simply meets the
 * ground. The colour of the LEDs at night is not published; no open night
 * photo was found, so they glow the frosted white they are by day.
 *
 * Night: the ray tips are `neon` (the LED rods). Nothing else is lit.
 * The 6-storey backlit photon panel on the tower facade belongs to the
 * Duke Energy Plaza model, not this one.
 */
import { Part, writeGlb, cross, len, type V3 } from './mesh'
import { finish } from './palette'

const SILVER = finish('photon-silver', 0xc9ced3, 0.4)
const LED = finish('neon-photon-led', 0xf4f2e8, 0.3)

// Camera direction of p1/p2 (estimated): looking toward 110°. Photo axes in
// the map frame: u to the right in the photo, w toward the camera.
const VIEW = (110 * Math.PI) / 180
const look: V3 = [Math.sin(VIEW), Math.cos(VIEW), 0]
const U: V3 = [-look[1], look[0], 0].map((c) => -c) as V3 // right of the view
const W: V3 = [-look[0], -look[1], 0]

type Ray = [number, number, number] // [u right, z up, w toward camera], metres from the hub to the tip
type Photon = { at: [number, number]; height: number; hubZ: number; hubR: number; stemR: number; rayR: number; rays: Ray[] }

// Rays read off p1 (u, z) with estimated depth w. Horizontal reach is scaled
// by 0.92 below so the larger one's span lands on the published 30 ft.
const BIG: Photon = {
  at: [-4.05, 4.09],
  height: 11.28,
  hubZ: 6.9,
  hubR: 0.45,
  stemR: 0.11,
  rayR: 0.15,
  rays: [
    [-4.8, 1.1, 0.8],
    [-4.7, -1.4, -0.5],
    [-2.5, -1.15, 2.6],
    [-0.6, -1.4, -2.2],
    [-0.7, 3.85, -1.0],
    [2.8, 4.38, 0.6],
    [2.7, 2.45, -2.0],
    [1.2, 0.1, 3.6],
    [5.3, -1.5, -0.6],
    [2.95, -2.4, 1.8],
    [-0.8, 0.6, -4.2],
  ],
}
const SMALL: Photon = {
  at: [4.06, -4.1],
  height: 9.75,
  hubZ: 6.4,
  hubR: 0.4,
  stemR: 0.1,
  rayR: 0.13,
  rays: [
    [-3.75, 0.7, 0.6],
    [-4.0, -0.2, -0.8],
    [-2.0, 2.05, 1.8],
    [-0.85, 2.2, -2.0],
    [1.15, 3.35, 0.4],
    [0.2, 1.5, 2.6],
    [1.6, 1.9, -1.8],
    [2.0, -0.35, 1.8],
    [1.45, -1.45, -1.2],
    [-0.7, -1.7, 1.2],
    [-0.9, -1.5, -1.6],
  ],
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const unit = (a: V3): V3 => scale(a, 1 / len(a))

/** Two unit vectors square to `d` and to each other. */
function basis(d: V3): [V3, V3] {
  const ref: V3 = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const a = unit(cross(d, ref))
  return [a, cross(d, a)]
}

/**
 * A round tube along a straight axis through `stations` ([distance, radius]),
 * smooth-shaded, closed with a cap at the far end when `capEnd`.
 */
function tube(part: Part, from: V3, dir: V3, stations: [number, number][], sides: number, capEnd: boolean) {
  const [a, b] = basis(dir)
  const ring = (t: number, r: number) =>
    Array.from({ length: sides }, (_, i) => {
      const th = (2 * Math.PI * i) / sides
      const n = add(scale(a, Math.cos(th)), scale(b, Math.sin(th)))
      return { p: add(add(from, scale(dir, t)), scale(n, r)), n }
    })
  const rings = stations.map(([t, r]) => ring(t, r))
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides
      const p = rings[k][i], q = rings[k][j], s = rings[k + 1][j], t = rings[k + 1][i]
      part.tri(p.p, q.p, s.p, undefined, undefined, undefined, [p.n, q.n, s.n])
      part.tri(p.p, s.p, t.p, undefined, undefined, undefined, [p.n, s.n, t.n])
    }
  }
  if (capEnd) {
    const last = rings[rings.length - 1], [tEnd] = stations[stations.length - 1]
    const c = add(from, scale(dir, tEnd))
    for (let i = 0; i < sides; i++) part.tri(c, last[i].p, last[(i + 1) % sides].p, undefined, undefined, undefined, [dir, dir, dir])
  }
}

/** A smooth-shaded sphere, slightly squashed (the hub is a little flatter than round). */
function hub(part: Part, c: V3, r: number, rz: number, seg: number) {
  const rows = seg / 2
  const pt = (i: number, j: number) => {
    const ph = (Math.PI * i) / rows, th = (2 * Math.PI * j) / seg
    const n: V3 = [Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph)]
    return { p: [c[0] + r * n[0], c[1] + r * n[1], c[2] + rz * n[2]] as V3, n }
  }
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < seg; j++) {
      const a = pt(i, j), b = pt(i + 1, j), d = pt(i, j + 1), e = pt(i + 1, j + 1)
      if (i > 0) part.tri(a.p, b.p, d.p, undefined, undefined, undefined, [a.n, b.n, d.n])
      if (i < rows - 1) part.tri(d.p, b.p, e.p, undefined, undefined, undefined, [d.n, b.n, e.n])
    }
  }
}

function build(ph: Photon, detail: boolean, metal: Part, led: Part) {
  const base: V3 = [ph.at[0], ph.at[1], 0]
  const c: V3 = [ph.at[0], ph.at[1], ph.hubZ]
  const sides = detail ? 14 : 8

  // The stem: thin, widening a little upward, then flaring into the hub.
  // Drawn a little thicker than it is so it reads (STYLE.md, thin members).
  const r0 = ph.stemR * 1.25
  const stem: [number, number][] = detail
    ? [[0, r0 * 1.15], [0.12, r0], [ph.hubZ * 0.5, r0 * 1.1], [ph.hubZ - 1.6, r0 * 1.3], [ph.hubZ - 0.9, r0 * 1.7], [ph.hubZ - 0.5, ph.hubR * 0.75], [ph.hubZ - 0.2, ph.hubR * 0.9]]
    : [[0, r0], [ph.hubZ - 1.4, r0 * 1.3], [ph.hubZ - 0.6, ph.hubR * 0.6], [ph.hubZ - 0.2, ph.hubR * 0.9]]
  tube(metal, base, [0, 0, 1], stem, sides, false)

  hub(metal, c, ph.hubR, ph.hubR * 0.9, detail ? 16 : 10)

  for (const [u, z, w] of ph.rays) {
    const v = add(add(scale(U, u * 0.92), scale(W, w * 0.92)), [0, 0, z])
    const L = len(v), d = unit(v)
    const tip = 0.5
    // The low model draws rays a little thicker than real so they read at
    // map scale; the detail model is closer to the photos (about 0.24 m
    // across at the hub, 0.1 m at the tip).
    const rr = ph.rayR * (detail ? 0.8 : 1)
    // Each ray swells into the hub like a webbed joint, then tapers.
    const body: [number, number][] = detail
      ? [[0, rr * 2.0], [ph.hubR * 0.9, rr * 1.8], [ph.hubR + 0.3, rr * 1.15], [ph.hubR + 0.9, rr * 0.95], [L * 0.6, rr * 0.7], [L - tip, rr * 0.5]]
      : [[0, rr * 1.9], [ph.hubR + 0.4, rr * 1.05], [L - tip, rr * 0.55]]
    tube(metal, c, d, body, detail ? 10 : 6, false)
    // The frosted LED rod, a touch wider than the ray end.
    const rt = rr * 0.6
    tube(led, add(c, scale(d, L - tip)), d, [[0, rt], [tip, rt]], detail ? 10 : 6, true)
  }
}

async function write(detail: boolean) {
  const metal = new Part(), led = new Part()
  for (const ph of [BIG, SMALL]) build(ph, detail, metal, led)
  const list = [
    { part: metal, material: SILVER },
    { part: led, material: LED },
  ]
  const tris = list.reduce((s, p) => s + p.part.triangles, 0)
  const cap = detail ? 40000 : 5000
  if (tris > cap) throw new Error(`over budget: ${tris} triangles`)
  const glb = writeGlb('Photon/s', list, {
    title: 'Photon/s',
    artist: 'Ivan Toth Depeña',
    license: 'CC0-1.0',
    source: 'generators/clt-photons.ts',
  })
  const out = new URL(`../models/clt-photons${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
