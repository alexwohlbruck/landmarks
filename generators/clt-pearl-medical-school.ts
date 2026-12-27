/**
 * Howard R. Levine Center for Education, Wake Forest University School of
 * Medicine Charlotte, at The Pearl (915 Pearl Park Way, 2025; Ayers Saint
 * Gross, exterior), Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-pearl-medical-school.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/1558943296) on the lowest ground. Placed at
 * bearing 43.0, square to the district's grid: -x (the bowed face) looks
 * north-west to Research One and the plaza, -y south-west over Pearl Park Way.
 *
 * Identity, in order:
 *  - a thin, tall sheet of blue glass, its north-west face bowed, under a
 *    two-storey crown of close fins;
 *  - behind it a dark, striped slab a storey or two lower, and a lower wing
 *    again behind that;
 *  - a dark recess that runs as one ribbon: under the glass at the south, up a
 *    jamb, and out under the glass again at the north, so the sheet seems to
 *    hang over a glass podium on round columns;
 *  - the sign high at the north end of the bowed face.
 *
 * Sign (the exception in STYLE.md "Famous signs": the user asked for the
 * buildings' own name signs to be lettered)
 *  - The Wake Forest shield beside "Wake Forest University / School of
 *    Medicine", and under it the Atrium Health tree in a teal disc beside
 *    "Atrium Health", in white letters standing off the glass. Up since
 *    January 2025 and still there in September 2026 (its end shows past
 *    Research One). The south-west ends of all three volumes are bare in the
 *    photos; the other sides are not photographed.
 *  - MEASURED through cameras fitted to two photos (January to April 2025;
 *    they agree to 0.2 m): the first line 15.6 m long on a baseline at 68.9 m,
 *    the second 12.8 m at 67.5 m, capitals 1.15 m; "Atrium Health" 12.0 m
 *    long at 64.25 m, capitals 1.43 m; the disc 3.2 m, the shield 3.25 m.
 *  - Letterforms: "Atrium Health" and the tree are the outlines of the
 *    public-domain logo file, whose proportions fit the sign; the Wake Forest
 *    lines are the photos' bold round sans drawn as strokes. The shield
 *    is traced from the same three photos, straightened: a pale plate with
 *    dark leaf-shaped cuts. It shares the mullions' grey, a little cooler than
 *    the real warm grey.
 *  - Night: the white letters and the disc glow. Lit from inside is an
 *    ESTIMATE: no open photo shows the sign at night, and the post that says so
 *    (one of the project's architects, LinkedIn) was only seen as a search
 *    engine's summary. The shield stays dark, as nothing says how it is lit. The crown and the two
 *    floors behind the sign are `glass`, dark at night, so that it reads.
 *
 * Evidence:
 *  - Identity: the school's campus address is 915 Pearl Park Way
 *    (https://school.wakehealth.edu/charlotte-campus); Ayers Saint Gross and
 *    CO Architects list the Howard R. Levine Center for Education, 14 floors:
 *    https://ayerssaintgross.com/work/project/the-howard-r-levine-center-for-education-and-research-1/
 *    https://coarchitects.com/projects/medical-health-sciences-education/wexford-the-pearl-innovation-district-2-2/
 *  - OSM: outline way/1558943296 (78 m) and, for the cameras, the neighbour
 *    way/1558943000. The outline is the plan; it has no parts.
 *  - Cameras MEASURED: five photos fitted together (EXIF focal length, OSM
 *    corners, ground from Mapterhorn; 1.5 to 3 px). They give, above the base:
 *    top 77.1 +/- 2.4 (OSM's 78 is used), foot of the crown 69.9, slab 70.1,
 *    lower wing 60.8, recess 52.0-53.9 at the north and 26.3-27.9 at the
 *    south, its jamb 27.5 m from the north corner, podium foot 10.7; and that
 *    OSM's 27 m south-west end is two volumes, the glass sheet (11 m) and the
 *    slab (13 m), with a dark slot between.
 *  - NC OneMap orthophoto (footings, about 2023): columns and cores agree
 *    with the outline.
 *  - Lidar (2016-17) predates the building; not used.
 *  - Terrain (Mapterhorn): about 5 m of fall from the north-west to the
 *    south-east; elevation 0.
 *  - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:...): "The Pearl Late January
 *    2025.jpg", "The Pearl Mid-March 2025.jpg", "The Pearl Mid-April 2025.jpg"
 *    (the whole sign, the crown, the recess), "The Pearl Early June 2025.jpg"
 *    and "The Pearl at the corner of South McDowell St and Pearl Park Wy Early
 *    September 2026.jpg" (the podium and its columns).
 *    Logo: "Atrium Health logo.svg" (public domain, same site).
 *  - Look-only, no shape taken from them: the school's own slideshow
 *    (https://school.wakehealth.edu/features/education/charlotte-campus-opens-for-medical-students),
 *    which shows the sign close up and three stepped tops from the south.
 *
 * Estimated: the north-east half of every volume, mirrored from the
 * south-west one; the recess's depth; the roof 4 m below the crown's edge and
 * its plant (no photo from above); column spacing; stripes on the lower wing.
 * Glass is one mid blue, between the overcast and the blue-sky photos.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, circle, inset, onWall, panel, save, triangulate, walls, area, type XY } from './chi-aon-center'
import { saveDetail } from './clt-honeywell-tower'
import { Pen, strokes } from './lettering'

const BEARING = 43.0
const ANCHOR: [number, number] = [35.213993, -80.8415088]

const TOP = 78, CROWN = 69.9, SLAB = 70.4, WING = 60.6
const FOOT = 10.7, PODIUM = 26.3, HANG = 27.9 // podium, and the glass over the recess at the south
const BOX = 52.0, LINTEL = 53.9 // the same at the north
const DARK = 61.5 // a floor line: the glass above it, behind the sign, stays dark at night
const JAMB = 27.5 // metres along the bowed face from the north corner

// The bowed face: a circle through OSM's two corners and its middle.
const O: XY = [64.15, 0.5], R = 85.05, LEN = 56.4
const A0 = Math.atan2(27.5 - O[1], -16.5 - O[0])
/** A point on the bow, u metres from the north corner, w metres out. */
const bow = (u: number, w = 0): XY => { const t = A0 + u / R; return [O[0] + (R + w) * Math.cos(t), O[1] + (R + w) * Math.sin(t)] }
/** The bow from u0 to u1 in n steps, north to south. */
const arc = (u0: number, u1: number, n: number, w = 0) => Array.from({ length: n + 1 }, (_, i) => bow(u0 + (i * (u1 - u0)) / n, w))
const SW: XY = [-5, -27.6], NW: XY = [-5, 27.6] // where the glass sheet meets the slot
const SLAB_RING: XY[] = [[-2.5, -28.3], [10.5, -28.3], [10.5, 27.6], [-2.5, 27.6]]
const WING_RING: XY[] = [[10.5, -16.9], [23.8, -16.9], [22.4, 18.5], [10.5, 17.9]]

// ---------------------------------------------------------------------------
// The sign. ATRIUM and TREE are the logo's outlines in cap heights, measured
// from the A's left foot; an outline inside another is a hole (see `fill`).
const ATRIUM = [
  '2.289,.992 2.289,.89 2.277,.846 2.247,.816 2.203,.805 2.102,.805 2.102,.906 2.113,.95 2.143,.98 2.187,.992',
  '3.244,0 3.244,.695 3.337,.695 3.379,.684 3.41,.653 3.423,.61 3.459,.655 3.509,.688 3.567,.708 3.626,.715 3.713,.702 3.784,.663 3.833,.601 3.879,.655 3.931,.69 3.989,.71 4.053,.715 4.116,.709 4.176,.688 4.227,.653 4.268,.603 4.295,.536 4.305,.451 4.305,0 4.122,0 4.122,.415 4.115,.466 4.093,.507 4.055,.535 4,.545 3.945,.534 3.904,.504 3.879,.461 3.87,.406 3.87,0 3.683,0 3.683,.415 3.676,.466 3.654,.507 3.616,.535 3.561,.545 3.506,.534 3.465,.504 3.44,.461 3.431,.406 3.431,0',
  '2.91,.077 2.876,.035 2.829,.006 2.775,-.011 2.719,-.016 2.628,-.002 2.554,.036 2.5,.095 2.467,.17 2.455,.256 2.455,.695 2.557,.695 2.601,.684 2.631,.653 2.642,.61 2.642,.293 2.65,.238 2.673,.195 2.713,.165 2.768,.154 2.823,.165 2.864,.193 2.889,.237 2.898,.293 2.898,.695 3.085,.695 3.085,.126 3.088,.052 3.093,0 2.915,0 2.911,.034',
  '2.098,0 2.098,.61 2.109,.653 2.139,.684 2.183,.695 2.285,.695 2.285,0',
  '1.984,.508 1.927,.512 1.871,.506 1.822,.487 1.783,.451 1.757,.395 1.748,.317 1.748,0 1.561,0 1.561,.695 1.744,.695 1.744,.593 1.784,.65 1.836,.683 1.892,.699 1.943,.703 1.988,.699 1.988,.508',
  '1.269,.695 1.407,.695 1.407,.528 1.269,.528 1.269,.24 1.278,.192 1.305,.166 1.35,.158 1.384,.161 1.407,.163 1.407,.008 1.385,0 1.35,-.006 1.301,-.008 1.227,.001 1.166,.029 1.12,.073 1.092,.133 1.082,.207 1.082,.528 .956,.528 .956,.695 .992,.695 1.04,.704 1.072,.727 1.092,.762 1.098,.805 1.098,.902 1.269,.902',
  '.354,.406 .63,.406 .492,.784',
  '.695,.228 .289,.228 .228,.057 .21,.028 .181,.007 .147,0 0,0 .383,1 .606,1 .988,0 .838,0 .803,.007 .775,.028 .756,.057',
  '8.149,.601 8.074,.587 8.016,.545 7.978,.48 7.962,.394 7.962,0 7.865,0 7.865,.959 7.878,.991 7.91,1.004 7.962,1.004 7.962,.569 7.974,.582 7.994,.605 8.024,.632 8.067,.659 8.124,.679 8.198,.687 8.278,.675 8.343,.642 8.39,.589 8.42,.518 8.43,.431 8.43,.004 8.332,.004 8.332,.406 8.322,.49 8.286,.551 8.228,.589',
  '7.45,.175 7.45,.581 7.316,.581 7.316,.662 7.332,.662 7.387,.671 7.428,.697 7.454,.738 7.462,.793 7.462,.886 7.548,.886 7.548,.662 7.702,.662 7.702,.581 7.548,.581 7.548,.195 7.561,.13 7.601,.091 7.666,.077 7.698,.081 7.698,.004 7.668,-.002 7.625,-.004 7.551,.008 7.497,.043 7.462,.099',
  '7.121,1 7.174,1 7.174,0 7.076,0 7.076,.959 7.09,.987',
  '6.556,.053 6.499,.063 6.457,.091 6.431,.13 6.422,.175 6.436,.235 6.478,.278 6.544,.301 6.784,.337 6.784,.28 6.774,.201 6.746,.137 6.699,.091 6.636,.062',
  '6.788,.106 6.788,.057 6.79,.028 6.792,0 6.885,0 6.882,.039 6.881,.093 6.881,.447 6.87,.529 6.836,.595 6.78,.643 6.704,.673 6.609,.683 6.512,.669 6.433,.63 6.375,.57 6.345,.492 6.438,.471 6.46,.529 6.499,.573 6.552,.6 6.617,.61 6.684,.601 6.733,.578 6.767,.545 6.786,.505 6.792,.463 6.79,.443 6.78,.421 6.758,.402 6.719,.39 6.528,.362 6.492,.355 6.45,.341 6.407,.317 6.37,.282 6.343,.233 6.333,.167 6.342,.111 6.369,.059 6.412,.016 6.473,-.014 6.548,-.024 6.628,-.014 6.688,.01 6.733,.042 6.765,.075',
  '5.666,.406 5.679,.465 5.707,.519 5.749,.564 5.806,.594 5.877,.606 5.964,.592 6.031,.552 6.075,.489 6.093,.406 6.093,.386 5.662,.386',
  '6.105,.195 6.071,.136 6.024,.092 5.964,.066 5.894,.057 5.818,.068 5.754,.1 5.705,.15 5.673,.215 5.662,.293 5.662,.313 6.194,.313 6.194,.337 6.181,.458 6.14,.555 6.075,.627 5.987,.672 5.877,.687 5.792,.674 5.716,.639 5.652,.585 5.603,.513 5.571,.429 5.56,.333 5.574,.222 5.612,.132 5.668,.063 5.737,.014 5.814,-.015 5.894,-.024 5.989,-.011 6.071,.027 6.137,.087 6.182,.167 6.172,.171 6.145,.181 6.118,.191',
  '5.317,0 5.317,.463 4.756,.463 4.756,0 4.654,0 4.654,1 4.715,1 4.747,.987 4.76,.955 4.76,.553 5.321,.553 5.321,.955 5.334,.987 5.365,1 5.426,1 5.426,0 5.413,0 5.386,0 5.354,0 5.328,0',
]
const TREE = [
  '-1.459,-.447 -1.459,-.362 -1.453,-.335 -1.434,-.317 -.938,-.024 -.924,-.01 -.918,.008 -.918,.171 -.927,.204 -.951,.228 -.979,.236 -1.012,.228 -1.524,-.073 -1.562,-.114 -1.576,-.167 -1.576,-.63 -1.381,-.607 -1.197,-.552 -1.028,-.468 -.876,-.357 -.746,-.222 -.639,-.068 -.559,.104 -.509,.29 -.491,.488 -.506,.669 -.548,.841 -.616,1.002 -.707,1.148 -.818,1.278 -.949,1.39 -1.095,1.481 -1.256,1.548 -1.428,1.591 -1.609,1.605 -1.79,1.591 -1.962,1.548 -2.123,1.481 -2.269,1.39 -2.399,1.278 -2.511,1.148 -2.602,1.002 -2.67,.841 -2.712,.669 -2.727,.488 -2.709,.29 -2.659,.104 -2.579,-.068 -2.472,-.222 -2.342,-.357 -2.19,-.468 -2.021,-.552 -1.837,-.607 -1.641,-.63 -1.641,-.167 -1.656,-.112 -1.694,-.073 -2.206,.228 -2.239,.236 -2.267,.228 -2.291,.204 -2.3,.171 -2.3,.008 -2.294,-.011 -2.28,-.024 -1.784,-.317 -1.765,-.336 -1.759,-.362 -1.759,-.447 -1.769,-.476 -1.793,-.495 -1.824,-.5 -1.988,-.448 -2.139,-.371 -2.273,-.27 -2.39,-.149 -2.485,-.011 -2.557,.144 -2.601,.311 -2.617,.488 -2.601,.669 -2.554,.839 -2.479,.996 -2.38,1.137 -2.258,1.259 -2.118,1.358 -1.961,1.433 -1.79,1.479 -1.609,1.496 -1.428,1.479 -1.257,1.433 -1.1,1.358 -.96,1.259 -.838,1.137 -.739,.996 -.664,.839 -.617,.669 -.601,.488 -.617,.311 -.661,.144 -.733,-.01 -.828,-.149 -.945,-.269 -1.079,-.369 -1.23,-.445 -1.394,-.496 -1.427,-.494 -1.45,-.476',
  '-1.385,1.223 -1.394,1.24 -1.589,1.353 -1.609,1.357 -1.629,1.353 -1.824,1.24 -1.833,1.223 -1.824,1.207 -1.629,1.093 -1.609,1.087 -1.589,1.093 -1.39,1.207',
  '-1.576,.211 -1.576,-.02 -.792,.443 -.777,.458 -.772,.475 -.772,.638 -.78,.669 -.804,.691 -.818,.698 -.833,.699 -.865,.691 -1.524,.305 -1.562,.264',
  '-1.576,.959 -1.576,.727 -1.198,.947 -1.184,.962 -1.178,.979 -1.178,1.142 -1.187,1.173 -1.211,1.195 -1.243,1.203 -1.276,1.195 -1.524,1.049 -1.552,1.029 -1.57,.998',
  '-1.576,.585 -1.576,.354 -.938,.727 -.924,.742 -.918,.76 -.918,.923 -.927,.954 -.951,.975 -.983,.984 -1.016,.975 -1.528,.675 -1.563,.638',
  '-1.698,.305 -2.357,.691 -2.369,.698 -2.385,.699 -2.418,.691 -2.442,.668 -2.45,.638 -2.45,.475 -2.445,.456 -2.43,.443 -1.646,-.02 -1.646,.211 -1.657,.264',
  '-1.698,1.057 -1.946,1.203 -1.979,1.211 -2.011,1.203 -2.035,1.18 -2.044,1.15 -2.044,.988 -2.038,.968 -2.024,.955 -1.646,.736 -1.646,.967 -1.649,1 -1.668,1.032',
  '-1.698,.679 -2.21,.979 -2.243,.988 -2.276,.979 -2.299,.956 -2.308,.927 -2.308,.764 -2.302,.745 -2.288,.732 -1.65,.354 -1.65,.585 -1.651,.621 -1.668,.654',
]
const read = (s: string): XY[] => s.split(' ').map((p) => p.split(',').map(Number) as XY)
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const within = (p: XY, r: XY[]) => r.reduce((k, a, i) => { const b = r[(i + 1) % r.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0] ? !k : k }, false)

/** Drop points that move an outline by less than `tol`. */
function thin(r: XY[], tol: number): XY[] {
  const out = [...r]
  for (let cut = true; cut && out.length > 3; ) {
    cut = false
    let best = tol, at = -1
    out.forEach((p, i) => {
      const a = out[(i + out.length - 1) % out.length], b = out[(i + 1) % out.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9
      const d = Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l
      if (d < best) { best = d; at = i }
    })
    if (at >= 0) { out.splice(at, 1); cut = true }
  }
  return out
}

type Place = (u: number, v: number, w: number) => V3
/** Fill outlines (holes found by containment) at depth w1, with sides down to w0 unless flat. */
function fill(part: Part, outlines: XY[][], place: Place, w0: number, w1: number, flat: boolean) {
  const rings = outlines.map(ccw)
  const holeOf = rings.map((r, i) => rings.findIndex((q, j) => j !== i && Math.abs(area(q)) > Math.abs(area(r)) && r.every((p) => within(p, q))))
  rings.forEach((outer, i) => {
    if (holeOf[i] >= 0) return
    let ring = outer
    const holes = rings.filter((_, j) => holeOf[j] === i)
    for (const h of holes) { // join the hole to the outline at their nearest points
      const hole = [...h].reverse()
      let best = Infinity, a = 0, b = 0
      ring.forEach((p, m) => hole.forEach((q, n) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best) { best = d; a = m; b = n } }))
      ring = [...ring.slice(0, a + 1), ...hole.slice(b), ...hole.slice(0, b + 1), ...ring.slice(a)]
    }
    for (const t of triangulate(ring)) part.tri(...(t.map((k) => place(ring[k][0], ring[k][1], w1)) as [V3, V3, V3]))
    if (flat) return
    for (const r of [outer, ...holes.map((h) => [...h].reverse())]) r.forEach((p, k) => { const q = r[(k + 1) % r.length]; part.quad(place(...p, w0), place(...q, w0), place(...q, w1), place(...p, w1)) })
  })
}

/** The Wake Forest lines: a bold round sans, cap height 1, x-height 0.72. */
function letter(c: string, n: number): { pen: Pen; w: number } {
  const p = new Pen(), x = 0.63, h = 0.085, r = 0.275 // centre-line x-height, half stroke, bowl radius
  const bowl = (cx: number) => p.circle([cx, r + h], r, r, n * 2)
  const PI = Math.PI
  switch (c) {
    case 'W': p.moveTo([0.09, 1]).lineTo([0.36, h]).lineTo([0.62, 0.92]).lineTo([0.88, h]).lineTo([1.15, 1]); return { pen: p, w: 1.24 }
    case 'F': p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([0.62, 1 - h]); p.moveTo([h, 0.47]).lineTo([0.56, 0.47]); return { pen: p, w: 0.62 }
    case 'U': p.moveTo([h, 1]).lineTo([h, 0.36]).arc([0.36, 0.36], PI, n).lineTo([0.635, 1]); return { pen: p, w: 0.72 }
    case 'S': p.moveTo([0.6, 0.72]).quadTo([0.55, 0.915], [0.34, 0.915], n / 2).cubicTo([0.02, 0.915], [0.02, 0.58], [0.34, 0.51], n).cubicTo([0.7, 0.44], [0.68, h], [0.34, h], n).quadTo([0.1, h], [0.07, 0.29], n / 2); return { pen: p, w: 0.68 }
    case 'M': p.moveTo([h, 0]).lineTo([h, 0.93]).lineTo([0.46, 0.2]).lineTo([0.835, 0.93]).lineTo([0.835, 0]); return { pen: p, w: 0.92 }
    case 'a': bowl(0.36); p.moveTo([0.635, 0.72]).lineTo([0.635, 0]); return { pen: p, w: 0.72 }
    case 'd': bowl(0.36); p.moveTo([0.635, 1]).lineTo([0.635, 0]); return { pen: p, w: 0.72 }
    case 'k': p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([0.55, 0.71]).lineTo([0.17, 0.34]); p.moveTo([0.3, 0.44]).lineTo([0.57, 0]); return { pen: p, w: 0.64 }
    case 'e': p.moveTo([0.09, 0.37]).lineTo([0.63, 0.37]).arc([0.36, 0.36], 1.78 * PI, n * 2); return { pen: p, w: 0.7 }
    case 'c': p.moveTo([0.36 + r * Math.cos(0.75), 0.36 + r * Math.sin(0.75)]).arc([0.36, 0.36], 2 * PI - 1.5, n * 2); return { pen: p, w: 0.64 }
    case 'o': bowl(0.36); return { pen: p, w: 0.72 }
    case 'r': p.moveTo([h, 0]).lineTo([h, 0.72]); p.moveTo([h, 0.38]).quadTo([0.12, x], [0.4, x], n / 2); return { pen: p, w: 0.42 }
    case 's': p.moveTo([0.49, 0.52]).quadTo([0.44, x], [0.28, x], n / 2).cubicTo([0.02, x], [0.04, 0.41], [0.28, 0.37], n / 2).cubicTo([0.56, 0.32], [0.54, h], [0.28, h], n / 2).quadTo([0.09, h], [0.06, 0.21], n / 2); return { pen: p, w: 0.56 }
    case 't': p.moveTo([0.2, 0.92]).lineTo([0.2, 0.22]).quadTo([0.2, h], [0.42, h], n / 2); p.moveTo([0, x]).lineTo([0.42, x]); return { pen: p, w: 0.44 }
    case 'f': p.moveTo([0.2, 0]).lineTo([0.2, 0.75]).quadTo([0.2, 0.915], [0.44, 0.915], n / 2); p.moveTo([0, x]).lineTo([0.42, x]); return { pen: p, w: 0.44 }
    case 'n': p.moveTo([h, 0]).lineTo([h, 0.72]); p.moveTo([h, 0.36]).arc([0.33, 0.385], -PI + 0.1, n).lineTo([0.58, 0]); return { pen: p, w: 0.66 }
    case 'h': p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([h, 0.36]).arc([0.33, 0.385], -PI + 0.1, n).lineTo([0.58, 0]); return { pen: p, w: 0.66 }
    case 'i': p.moveTo([0.1, 0]).lineTo([0.1, 0.72]); p.moveTo([0.1, 0.83]).lineTo([0.1, 1.02]); return { pen: p, w: 0.2 }
    case 'l': p.moveTo([h, 0]).lineTo([h, 1]); return { pen: p, w: 0.17 }
    case 'v': p.moveTo([0.08, 0.72]).lineTo([0.33, 0.06]).lineTo([0.58, 0.72]); return { pen: p, w: 0.66 }
    case 'y': p.moveTo([0.08, 0.72]).lineTo([0.34, 0.08]); p.moveTo([0.6, 0.72]).lineTo([0.25, -0.24]); return { pen: p, w: 0.68 }
  }
  return { pen: p, w: 0.26 } // a space
}
/** A line of text spaced to be `length` cap heights long. */
function line(text: string, length: number, n: number): Pen {
  const g = [...text].map((c) => letter(c, n)), gap = (length - g.reduce((s, q) => s + q.w, 0)) / (g.length - 1), all = new Pen()
  let u = 0
  for (const q of g) { all.add(q.pen, u); u += q.w + gap }
  return all
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const glass = new Part(), dark = new Part(), grey = new Part(), white = new Part(), teal = new Part(), high = new Part()
  const SEG = detail ? 16 : 8 // facets of the whole bow
  const steps = (u0: number, u1: number) => Math.max(1, Math.round(((u1 - u0) / LEN) * SEG))
  /** A flat strip on the bow. */
  const strip = (p: Part, u0: number, u1: number, z0: number, z1: number, out: number) => {
    const a = arc(u0, u1, steps(u0, u1), out)
    for (let i = 0; i < a.length - 1; i++) p.quad([...a[i], z0], [...a[i + 1], z0], [...a[i + 1], z1], [...a[i], z1])
  }
  /** An upright on the bow: a face, and in the detail model its two sides. */
  const upright = (p: Part, u: number, wide: number, z0: number, z1: number, out: number) => {
    const a = bow(u - wide / 2, out), b = bow(u + wide / 2, out), c = bow(u - wide / 2), d = bow(u + wide / 2)
    p.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1])
    if (!detail) return
    p.quad([...c, z0], [...a, z0], [...a, z1], [...c, z1])
    p.quad([...b, z0], [...d, z0], [...d, z1], [...b, z1])
  }

  // --- The glass sheet, hung over the recess: lower at the south than at the north.
  const all: XY[] = [SW, NW, ...arc(0, LEN, SEG)] // its last point is the south corner
  const jambWall = (u: number): XY => [-5, bow(u)[1]]
  const south: XY[] = [SW, jambWall(JAMB), ...arc(JAMB, LEN, steps(JAMB, LEN))]
  const north: XY[] = [jambWall(JAMB), NW, ...arc(0, JAMB, steps(0, JAMB))]
  const S0 = bow(LEN), N0 = bow(0)
  strip(glass, 0, LEN, LINTEL, DARK, 0)
  strip(high, 0, LEN, DARK, TOP, 0)
  strip(glass, JAMB, LEN, HANG, LINTEL, 0)
  const plane = (p: Part, a: XY, b: XY, z0: number, z1: number, out = 0) => panel(p, a, b, 0, onWall(a, b).L, z0, z1, out)
  plane(glass, S0, SW, HANG, DARK); plane(high, S0, SW, DARK, TOP)
  plane(glass, NW, N0, LINTEL, DARK); plane(high, NW, N0, DARK, TOP)
  cap(dark, south, HANG, false)
  cap(dark, north, LINTEL, false)
  { const a = bow(JAMB), b = jambWall(JAMB); dark.quad([...b, BOX], [...a, BOX], [...a, LINTEL], [...b, LINTEL]) } // the jamb's head
  plane(dark, SW, NW, SLAB, TOP) // its back, above the slab
  // roof 4 m down inside the crown, with its plant
  {
    const rim = inset(all, 0.5)
    all.forEach((p, i) => { const j = (i + 1) % all.length; dark.quad([...p, TOP], [...all[j], TOP], [...rim[j], TOP], [...rim[i], TOP]); dark.quad([...rim[j], TOP - 4], [...rim[i], TOP - 4], [...rim[i], TOP], [...rim[j], TOP]) })
    cap(grey, rim, TOP - 4)
    const P: XY[] = [[-15, -19], [-8, -19], [-8, 19], [-15, 19]]
    walls(grey, P, TOP - 4, TOP - 1); cap(grey, P, TOP - 1)
  }

  // --- The dark recess behind the ribbon.
  const core: XY[] = [[-2.5, -25.4], [-2.5, 25.4], ...arc(0, LEN, SEG, -2).map(([x, y]): XY => [x, Math.max(-25.4, Math.min(25.4, y))])]
  walls(dark, core, PODIUM, HANG); walls(dark, core, BOX, LINTEL)
  { // the jamb: a slot 1.3 m wide and 1.3 m deep beside the north box
    const a = bow(JAMB - 1.3), b = bow(JAMB - 1.3, -1.3), c = bow(JAMB, -1.3), d = bow(JAMB)
    dark.quad([...b, PODIUM], [...c, PODIUM], [...c, LINTEL], [...b, LINTEL])
    dark.quad([...a, PODIUM], [...b, PODIUM], [...b, BOX], [...a, BOX])
    dark.quad([...c, HANG], [...d, HANG], [...d, LINTEL], [...c, LINTEL])
  }

  // --- The podium, and the north box that stands on it.
  strip(glass, 0, LEN, FOOT, PODIUM, 0)
  strip(glass, 0, JAMB - 1.3, PODIUM, BOX, 0)
  plane(glass, S0, [-2.5, -27.75], FOOT, PODIUM)
  plane(glass, [-2.5, 27.6], N0, FOOT, BOX)
  const podium: XY[] = [[-2.5, -27.75], [-2.5, 27.6], ...arc(0, LEN, SEG)]
  cap(grey, podium, PODIUM)
  cap(dark, podium, FOOT, false)
  cap(grey, [[-2.5, bow(JAMB)[1]], [-2.5, 27.6], ...arc(0, JAMB - 1.3, steps(0, JAMB))], BOX)

  // --- The dark slab and the lower wing, striped with glass.
  const stripes = (a: XY, b: XY, z0: number, z1: number, wide = 0.85) => {
    const { L, P } = onWall(a, b), n = Math.max(1, Math.round((L - wide) / 2.95)), pitch = (L - wide) / n
    plane(glass, a, b, z0, z1)
    for (let k = 0; k <= n; k++) {
      const s = k * pitch, o = detail ? 0.3 : 0.12
      panel(dark, a, b, s, s + wide, z0, z1, o)
      if (detail) { dark.quad(P(s, z0, 0), P(s, z0, o), P(s, z1, o), P(s, z1, 0)); dark.quad(P(s + wide, z0, o), P(s + wide, z0, 0), P(s + wide, z1, 0), P(s + wide, z1, o)) }
    }
    panel(dark, a, b, 0, L, z1 - 0.7, z1, detail ? 0.32 : 0.14)
    if (detail) for (let z = z0 + 4.2; z < z1 - 2; z += 4.2) panel(dark, a, b, 0, L, z - 0.09, z + 0.09, 0.05)
  }
  const [s0, s1, s2, s3] = SLAB_RING, [w0, w1, w2, w3] = WING_RING
  stripes(s0, s1, FOOT, SLAB); stripes(s2, s3, FOOT, SLAB)
  stripes(s1, w0, FOOT, SLAB); stripes(w3, s2, FOOT, SLAB)
  stripes(w0, w3, WING, SLAB)
  stripes(w0, w1, FOOT, WING); stripes(w1, w2, FOOT, WING); stripes(w2, w3, FOOT, WING)
  dark.quad([...s0, SLAB], [s0[0], -25.4, SLAB], [s0[0], -25.4, PODIUM], [...s0, PODIUM]) // the slot's sides and back
  dark.quad([s3[0], 25.4, PODIUM], [s3[0], 25.4, SLAB], [...s3, SLAB], [...s3, PODIUM])
  dark.quad([...s0, PODIUM], [s0[0], -27.75, PODIUM], [s0[0], -27.75, FOOT], [...s0, FOOT])
  for (const y of [-25.4, 25.4]) plane(dark, y < 0 ? [-5, y] : [-2.5, y], y < 0 ? [-2.5, y] : [-5, y], y < 0 ? PODIUM : BOX, SLAB)
  dark.quad([...SW, HANG], [-5, -25.4, HANG], [-5, -25.4, TOP], [...SW, TOP])
  dark.quad([-5, 25.4, LINTEL], [...NW, LINTEL], [...NW, TOP], [-5, 25.4, TOP])
  cap(grey, [[-5, -25.4], [-2.5, -25.4], s0, s1, s2, s3, [-2.5, 25.4], [-5, 25.4]], SLAB)
  cap(grey, WING_RING, WING)
  cap(dark, SLAB_RING, FOOT, false); cap(dark, WING_RING, FOOT, false)

  // --- The set-back ground floor and the round columns.
  const ground: XY[] = [[-15, -24], [7.5, -24], [7.5, -13.5], [20.5, -13.5], [19.5, 15], [7.5, 15], [7.5, 24.5], [-14, 24.5], bow(14, -3.2), bow(28, -3.2), bow(42, -3.2)]
  walls(glass, ground, 0, FOOT)
  const feet: XY[] = [[-14.8, -25.6], [-6.3, -26.1], [2.2, -26.5], [9, -26.6], ...[47, 38, 29, 20, 11].map((u) => bow(u, -1.4)), [-15, 26.1], [-6.3, 26.1], [2.2, 26.1], [9, 26.1], [22.3, -15.3], [22, -4.5], [21.5, 6.3], [21, 17]]
  for (const [x, y] of feet) { const c = circle(x, y, 0.75, detail ? 12 : 6); walls(grey, c, 0, FOOT) }

  // --- Mullions, floors and the finned crown.
  const BAYS = 17, bay = LEN / BAYS
  const foot = (u: number) => (u < JAMB ? LINTEL : HANG)
  for (let k = detail ? 0 : 1; k <= BAYS; k += detail ? 1 : 2) upright(grey, Math.min(LEN - 0.12, Math.max(0.12, k * bay)), detail ? 0.14 : 0.24, foot(k * bay), TOP, detail ? 0.3 : 0.08)
  strip(dark, 0, LEN, CROWN - 0.15, CROWN + 0.15, 0.04)
  strip(dark, 0, LEN, TOP - 0.4, TOP, 0.05)
  const ends: [XY, XY, number][] = [[S0, SW, HANG], [NW, N0, LINTEL]]
  for (const [a, b, z0] of ends) {
    const { L, P } = onWall(a, b)
    for (let k = 0; k <= 4; k++) {
      const s = Math.min(L - 0.15, Math.max(0.15, (k * L) / 4)), o = detail ? 0.45 : 0.1
      panel(grey, a, b, s - 0.15, s + 0.15, z0, TOP, o)
      if (detail) { grey.quad(P(s - 0.15, z0, 0), P(s - 0.15, z0, o), P(s - 0.15, TOP, o), P(s - 0.15, TOP, 0)); grey.quad(P(s + 0.15, z0, o), P(s + 0.15, z0, 0), P(s + 0.15, TOP, 0), P(s + 0.15, TOP, o)) }
    }
    panel(dark, a, b, 0, L, CROWN - 0.15, CROWN + 0.15, 0.04)
    if (!detail) continue
    for (let z = z0 + 4.2; z < CROWN - 1; z += 4.2) panel(dark, a, b, 0, L, z - 0.07, z + 0.07, 0.03)
    for (let k = 0; k < 12; k++) if (k % 3) panel(grey, a, b, (k * L) / 12 - 0.06, (k * L) / 12 + 0.06, CROWN, TOP, 0.2)
  }
  if (detail) {
    for (let z = HANG + 4.2; z < CROWN - 1; z += 4.2) strip(dark, z < LINTEL ? JAMB : 0, LEN, z - 0.07, z + 0.07, 0.03)
    for (let k = 0; k < BAYS * 3; k++) if (k % 3) upright(grey, (k * bay) / 3, 0.08, CROWN, TOP, 0.15)
    for (let z = FOOT + 5.2; z < BOX - 1; z += 5.2) strip(dark, 0, z < PODIUM ? LEN : JAMB - 1.3, z - 0.07, z + 0.07, 0.03)
  }
  // the podium's broad dark uprights: every second bay, and close on its south end
  for (const u of [3.2, 11.4, 19.6]) upright(dark, u, 0.9, FOOT, BOX, 0.2)
  for (const u of [33.3, 38.7, 44.1, 49.6]) upright(dark, u, 0.8, FOOT, PODIUM, 0.2)
  for (const [a, b, z1] of [[S0, [-2.5, -27.75], PODIUM], [[-2.5, 27.6], N0, BOX]] as [XY, XY, number][]) {
    const { L } = onWall(a, b)
    for (let k = 0; k < 5; k++) panel(dark, a, b, (k * (L - 0.7)) / 5, (k * (L - 0.7)) / 5 + 0.7, FOOT, z1, 0.15)
  }

  // --- The sign, 0.5 m off the glass.
  const at = (u0: number, z0: number, k: number): Place => (u, v, w) => [...bow(u0 + u * k, w), z0 + v * k]
  const n = detail ? 8 : 4, off = 0.5, front = 0.66
  const words = (text: string, metres: number, z: number) => {
    const place = at(6.95, z, 1.15)
    strokes(white, line(text, metres / 1.15, n).paths, { width: detail ? 0.18 : 0.21, depth: front - off, place: (u, v, w) => place(u, v, off + w), flat: !detail })
  }
  words('Wake Forest University', 15.6, 68.9)
  words('School of Medicine', 12.8, 67.5)
  const atrium = at(6.5, 64.25, 1.43)
  const logo = (o: string[]) => o.map((s) => thin(read(s), detail ? 0.004 : 0.03))
  const fat = (r: XY[][]) => detail ? r : r.map((q, i) => inset(ccw(q), r.some((p, j) => j !== i && within(q[0], p)) ? 0.03 : -0.03)) // thickened a little to carry
  fill(white, fat(logo(ATRIUM)), atrium, off, front, !detail)
  { // the tree: white on a teal disc
    const c: XY = [-1.61, 0.485], d = circle(c[0], c[1], 1.17, detail ? 32 : 14)
    fill(teal, [d], atrium, off - 0.1, front - 0.12, !detail)
    fill(white, logo(TREE), atrium, front - 0.12, front, !detail)
  }
  { // the shield: a pale plate with dark leaf-shaped cuts, in shield widths up from its tip
    const shield = at(4.85, 67.45, 3.25)
    const right: XY[] = [[0, 0], [0.16, 0.1], [0.3, 0.24], [0.42, 0.44], [0.48, 0.64], [0.5, 0.86]]
    const edge: XY[] = [...right, [0.25, 0.895], [0, 0.905], [-0.25, 0.895], ...right.slice(1).reverse().map(([x, y]) => [-x, y] as XY)]
    fill(grey, [edge], shield, off, front, !detail)
    /** A leaf from a to b, `wide` across, its middle pushed `bend` to the left of a→b. */
    const leaf = (a: XY, b: XY, wide: number, bend: number): XY[] => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = detail ? 6 : 3, side = (k: number) => Array.from({ length: m - 1 }, (_, i): XY => {
        const s = (i + 1) / m, o = Math.sin(Math.PI * s) * (bend + (k * wide) / 2)
        return [a[0] + (b[0] - a[0]) * s - ((b[1] - a[1]) / L) * o, a[1] + (b[1] - a[1]) * s + ((b[0] - a[0]) / L) * o]
      })
      return [a, ...side(-1), b, ...side(1).reverse()]
    }
    const cuts: [XY, XY, number, number][] = [[[-0.37, 0.82], [-0.06, 0.52], 0.08, 0.03], [[0.35, 0.82], [0.06, 0.52], 0.13, -0.03], [[-0.29, 0.52], [-0.19, 0.24], 0.08, 0.03], [[0.32, 0.52], [0.19, 0.26], 0.08, -0.03], [[-0.01, 0.48], [0, 0.09], 0.12, 0]]
    fill(dark, [...cuts.map(([a, b, w, k]) => leaf(a, b, w, k)), [[-0.08, 0.84], [0.02, 0.73], [0.13, 0.84]]], shield, front, front + 0.03, true)
  }

  return [
    { part: glass, material: { ...PALETTE.window, color: 0x6f94bb } },
    { part: dark, material: finish('pearl-dark-frame', 0x3d3f44) },
    { part: grey, material: PALETTE.roof },
    { part: white, material: finish('neon-pearl-white', 0xf4f6f5, 0.6) },
    { part: teal, material: finish('neon-atrium-teal', 0x008c95, 0.6) },
    { part: high, material: { ...PALETTE.glass, color: 0x6f94bb, roughness: 0.35 } },
  ]
}

if (import.meta.main) {
  const name = 'Levine Center, Wake Forest School of Medicine Charlotte'
  const low = build(false), high = build(true)
  for (const [k, m] of [['low', low], ['detail', high]] as const) console.log(k, m.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '))
  await save('clt-pearl-medical-school', name, ANCHOR, BEARING, low)
  const file = process.argv[2] ? process.argv[2].replace(/\.glb$/, '.detail.glb') : new URL('../models/clt-pearl-medical-school.detail.glb', import.meta.url).pathname
  await saveDetail(file, name, ANCHOR, BEARING, high)
}
