/**
 * Tiana's Bayou Adventure, Disneyland Park, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-tianas-bayou-adventure.ts [low|detail]
 * Writes models/dlr-tianas-bayou-adventure.glb and .detail.glb, with dlr-tianas-bayou-kit.ts.
 *
 * The log flume of 1989, rebuilt from Splash Mountain and opened again on 15 November 2024: a mountain grown over with
 * vines, the 16 m drop out of its crown beside a boathouse, the Tiana's Foods water tower under its tiara, the yellow
 * entrance barn and the painted gallery of the queue, and the plain show building behind. This is the ride of today; nothing
 * of the old one's red rock or its characters is in it.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, bearing 0.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023, in the middle of the rebuilding: the rock
 *   every 0.5 m (RELIEF), the mill's roof, the barn's ridge, the halls and the show building. Highest return 22.5 m over the
 *   datum, 23.8 m over y = 0; work platforms then stood in the drop.
 * - Six photographs of 2024 and 2025 with a joint camera fit (one to six pixels at 1024 wide, but 30 for one point of one):
 *   the summit (22.1 +- 0.7 m, so the finished crown is as high as the lidar's), the lip and foot of the drop, and the water tower, built after
 *   the flight: its place to about 1.5 m, its eaves to 1 m; it is set 1.1 m east of the solution, clear of the flume. Counted down from the tiara's tip, 9.8 m ends on the lidar's ground.
 * - OpenStreetMap (ODbL): outlines, the flume, the paths of the queue.
 * PUBLISHED: drop 52.5 ft (16 m) at 45 degrees, opening day (Wikipedia); tower 32 ft (9.8 m), given for its twin in Florida: https://www.wdwmagic.com/attractions/tianas-bayou-adventure/news/28may2024-how-disney-brought-tianas-water-tower-to-life-at-magic-kingdom.htm
 *
 * ESTIMATED
 * - The two ledges on each side of the drop: their heights from one photo, their plan partly by eye. The colours of the ledges away from the pond.
 * - The gallery: five panels from the photos, its length from OSM, its height from the barn's; trees hide it from the lidar. The exit's shed.
 * - The backs, the loading hall and the show building, in no photo: their shapes from the lidar, colours neutral.
 * - The sign on the lane: its size against its posts, its place from one photo's geotag, to about 4 m.
 * - The open flume loop: line from OSM, level from the lidar, its look from the logs seen beside the tower.
 * LETTERING, which goes beyond "Famous signs" in STYLE.md: A CELEBRATION OF FAMILY AND FRIENDS OF NEW ORLEANS on the banner, TIANA'S FOODS on the tower, MAIN ENTRANCE, and TIANA'S BAYOU ADVENTURE on the lane, whose two big words are traced. The low model has TIANA'S on the tower only. The banner's third line and the small words on the tower are too small.
 * METAL AND GLASS: none. The tiara is painted white; the tower's roof, the lamps and the weathervanes are dark and matt. The few small windows are drawn as dark openings.
 * LEFT OUT: the made cypresses and their moss, reeds, irises and water lilies (planting), logs and riders, frogs, barrels, fences, lamp posts.
 * PAINTINGS: Malaika Favorite's murals are only hinted at, by ribbons of their colours; they are not copied.
 * TERRAIN: y = 0 is NAVD88 39.3 m, 0.3 m under the lowest ground, on which the map stands it; the pond and the lane lie 4 to 5 m higher.
 * NIGHT: the mountain is floodlit in violet and blue from the pond; a map washes it in its own colours.
 *
 * Photographs:
 * - Tiana's Bayou Adventure Disneyland - 54392346925, Jeremy Thompson, 2025-03-15, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_Disneyland_-_54392346925.jpg (measured: mill, banner, drop, ledges)
 * - Tiana's Bayou Adventure at Disneyland, Contributor19, 2024-10-29, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_at_Disneyland.jpg (measured: crown, mouth, water tower)
 * - Tiana's Bayou Adventure Disneyland - 54392161964, Jeremy Thompson, 2025-03-15, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_Disneyland_-_54392161964.jpg (measured: crown, boulders, drop)
 * - Disneyland, Jeremy Thompson, 2025-03-15, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54392205288/ (measured: front, tower)
 * - Disneyland, Jeremy Thompson, 2025-01-12, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54267964137/ (measured: front, tower)
 * - Tiana’s Bayou Adventure, Jonathan Cook-Fisher, 2025-07-27, CC BY 4.0: https://www.flickr.com/photos/jcookfisher/54684868253/ (measured; night lighting)
 * - Lillies, Tiana's Bayou Adventure, Critter Country, Disneyland, Cory Doctorow, 2024-11-02, CC BY-SA 2.0: https://www.flickr.com/photos/doctorow/54114167348/ (the whole banner, colours of the mill)
 * - Disneyland, Jeremy Thompson, 2025-01-12, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54269092143/ (the entrance barn)
 * - Disneyland, Jeremy Thompson, 2025-01-12, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54269093784/ (the gallery and the barn in line)
 * - Disneyland, Jeremy Thompson, 2025-01-12, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54267963567/ (the gallery gable, the turret)
 * - Disneyland, Jeremy Thompson, 2025-03-15, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54391976651/ (the last three paintings, lanterns)
 * - Tiana's Bayou Adventure sign at Disneyland, Contributor19, 2025-01-06, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_sign_at_Disneyland.jpg (traced: the lettering of the sign)
 * - Tiana's Bayou Adventure sign, daveynin, 2026-04-10, CC BY 4.0: https://www.flickr.com/photos/daveynin/55359474925/ (the sign with its posts, and its place)
 * - Tiana's Bayou Adventure (Disneyland) 1, Jeremy Thompson, 2025-03-15, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_(Disneyland)_1.jpg (the rock of the north side)
 * - Tiana's Bayou Adventure construction, May 2024, Jeremy Thompson, 2024-05-16, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_construction,_May_2024.jpg (the north side, unfinished)
 */
import { finish } from './palette'
import { Part, writeGlb, type V3 } from './mesh'
import { heights, noise, type Relief } from './dlr-big-thunder-rock'
import { Pen, strokes, type Pt } from './lettering'
import { bar, block, boulder, channel, drop, face, mill, mouth, plate, rect, rock, tower, write, type Place } from './dlr-tianas-bayou-kit'

const fine = (process.argv[2] ?? 'low') === 'detail'

/** In the code, places are metres east and north of -117.9225, 33.8121, and heights are above NAVD88 40.6 m; the output moves to the anchor, and up so that y = 0 is NAVD88 39.3 m. */
const ANCHOR: Pt = [-31.4, -20.2], LIFT = 1.3
const Z = (h: number) => h + LIFT

// ---------------------------------------------------------------------------------------------- materials
const stone = new Part(), grey = new Part(), vine = new Part(), wood = new Part(), yellow = new Part(), white = new Part()
const grass = fine ? new Part() : vine, bloom = fine ? new Part() : vine, shingle = fine ? new Part() : grey, teal = fine ? new Part() : vine, purple = fine ? new Part() : wood, lantern = new Part()

// ---------------------------------------------------------------------------------------------- the rock
/** The top of the rock every 0.5 m, from the lidar, without trees and without what is modelled on its own. */
const RELIEF: Relief = { x0: -61.75, y0: -32.75, step: 0.5, nx: 184, ny: 110, base: 0.0, q: 0.1, b64: 'eNrt23dXU+nWAPDzSfgQVlQGCTV0iIBAgiESTALknDRSKOm9EgRCUTpIs2AbRSRBnXnHGUcU/Ouu9d4795u8ez/nhICXmblrvYSyFnuUEnH8nc1+9nnKgaLO4izO4izO4izO4r+NjIyM0+k2Gk2mU+g2GCEMhtPnNhgN+s5Orfp0sfUGg0GvY9RqmlaeOjdDdyiVyvY2xSlz0x1yyW1pq0wmOz1uHJTK9laJWCxtvSOXy0+RW98ul0rEosZGIcAlklNSJ0YjulvEDSQaRZJm8X/zFz2R/gNflxzNhRN3h0J6W9LAwYUisfjv5V5ftD/q/e5SILxen8/n9QpyUi9nV99Ij9vQ0a64La6HqKpn4c1/l3OvN4Juq5X9tFniYdGojkYB7pXcKmgooKiiuuoa0a3m2nTcLw00wBuBXV1VXY2lcqu5+W++3V5vtB/cHo/b7SBer5eDe0PRaF8E5c0QYpGork4MeVAc/n3N2Em3tysa6uvr0A1yYROy/woOxAjrTubZy33g84ciEOEAvkb+LxL0SzQK5eHXvbJdcUtUX18D7qqcnJzGRjELb/6Tr29GYjQa9XhScEw9uQCAh8OhYMBHvgudLFyl0dBKZfOhy8XgvlmTy+MBO6eioZEUCubp4J6BVnS7wYr/7SY8eRXBALjxI48HE9Ci0Rp9fmXz4cMpYUN9LefOyamvh2Z+S/wnZQ7pdrvc4Ha7IJxOp8uzz80WjIdcFYQO2DasIJ9PrUnD9A3cuXk5yWgAuVgiuQ1xQHUDNhyNsmqn081m9vtwk0vyeD1sbwS606tNQ84vX72cl5ebTDq0xIZmcLe03Jb+J9vhcELfcNK0w+lys0yzxbnfTa7JxXZHr8fNVpBWq9MduvzKlVw2WDo28yZIuLSN3lfcLofd7nAE+wI0Tas4tsVstuxJNZtvB1yek5R/l9FgN7jdwHf19qZBnvPD1cu5+fn5XLE0YLmIRCKaUSW/ohsSabMB3BPwAFuFVaLC6LXvqvXwqTvpRri5C+AGgLtJaen1DuehV8ulS5cAns+WC4GDnBGJUj3QZrH09GigKhgGgAx5azBbHLvpJtdB2ODGUWAxWyzgNtgh8FKcfX3hkN97uPJLGJfz83PBzWtEN6ZcJKrCP4Ts2i29Pd0aSLClh2WDW2222Bzu3YSrkoFuzDFcKboNXSaT2eqMjcX6+8JBvxeu4HDlFy9ezC8o4OU2cG4a3VU8qtsMVWLu6ekGUw++Q7bDCcVttTuwfr+Hq2AAQDh0Op2eyI1Gsz8WuwvuUADdTkZ0mNVy8eK1gsICPrqxUKTSVnCXG3vNdpsV0t0FSe7u6SZu8o13wEh1+wLBACfXp+D4bdDroI/o9UC3dZn7Y7HBwbuRcJC4nZKmC4coz7x27YdCfkkDkTdKIVqrqoymXovVgokGr7G72wRuC3Y7/O1yB0KhUDjMTrNScC+83K3TQq47O/X2ycmp0eFYbHj4bpjNt8spyT5MOHX10hU+v7ge4Q11tVUtADeZbDaLuRfgGoahdTqNiukiZI8vEOoDXzgSjUbCfrzNaDTw52qVyuMNRCKhkMPjQPfk9PTU1DDEaF/Q53WTYesQZddlH6Y8M/NKdnbxzQZgF/J4PJAbrVZw95otvQw0QTWwiBvY4b6+vmi0/+7dwcFYLOb3enuMRmOPpcvV13cXXogNLy0vW/XWmZmZqUlgj42hG+YCXi+4YQgJD7crXoYhWlxby4fbKI9XXiUxohu6msUAFQBsFXtTDATCEXAjewhqYDgW8Pt9PWYYrH1DsdjS0jKoIfqAPTk+ju6BoJ+9+3s9MDRFhw2Hm+ilK4WFhcQNUWU0m80myLeRq95Ozh2ChEfHxu6PT0xMjCMcxqjV7hyIzRFxHGJjeXl+Zmp8fHxwcGAgGEi5HczhZ5yUy9WcXLwTkTDiTqjJZNSn3E63PxAMRQaBPTE5NTU5OTEyMoLrh/7B+7OEvfwwzsrnpsYXlgYHYFD6/Uk23KDa0uEG+ZWr+fl8fiGBVyLcaOwk90kV2wb9kPDBkbH79yenpmHkgXziXjQ6MDQ5O7eysoLulxtEPj/3YGlp6W40lGRjD4UAdmNZGhb+V69l8ZNwXiXmu5OGWQv0QbwnOv1+cA9DlUxNz8xgyyBZn5icnV15+OjJ0yePHr14m3gfjyfiDxYWlpamk24Px3YIlaK0uCkqK6uwlHPz2qFYkm6AO5xevz80GBsF98zM7CyMvtkZwE9OzS6sAPsFxHrip58BHl9cWISERyMwPfGSqReB24WMoqUsTUcIIOeKPBcqRa+iGYadncC/7fNHBmJQ3lPTsxhzc3Ozs9NTsw8WVx6vPnvx8tX6euIDcccXF7G3oBtXFuB2wRtKyyik4jSdfWRlZeXtcWtoDs5gM/RF+odGYVhOQ77n5h9AzMH7heWHj1efv3j1en09vvnh/SY7OjdWlkciPpiLkxqBG4+WosrKmjPSdGgD7izOnSxwLkxOpwfcw/fH0T33AIp4YRF/L0OZPH/+I7g34pvv33/45ddfE2xjiXjYdEPC7eypQUa63BkEXgRrudw8gOvUXJkwZLkWgfYxAvCZ2fkHC4tYxFAOK5jul69er4H73Qdgf/r98+/vSc6jZL1nt9ts5uRpR9oOybKyfrheVlGRl5cngITrCNtgUDEqnQMWyv0DQ6P3xqdnHpChB+wVaCbg/vHV2pu38Xfvf/7lt98/b21tff5M5F4P1AmwrWadNt37oFXXcUuruJhfDXCdhm3hKpVWa3A60R0bvTcxMYNuVBP2M2CvAfsDsD9tfYHY2vq6vR2PD3qgsh02gOt16XZTAsGNG4LKyspqQVeXScNgK1SpNVqtFu72/QODQ8OQ8YmFpRWOjU3wx9drbzdItj9tbW9/xdje2UlAwtGN8i59+tmcuxLdOoYmBa4BuM7pGh4eGoqNjN67Pw5kDGTjoFx7uwnsj8DeQfj2Nrh3EhuDIeJ22Hq70u2GIhEIqisrS0uqcWSq2HaiRrgTZ9UwYR0dhTYOBfLo8ePHwIZ0v17beEfYX799+wZyzh2PcW67tTvt9V1ZVVVVWVlRXlraajIZtCr2lkkqxUXgwyOjOL16/ATUqxx7feOnXz7+9vnLNrp3draxTnZ24vMBuF86XbTTYU63u7SsDGqkvLwMAhJO5lZYKuDWaDQIHx5B+Pjq6uoT6IDYAt/FN+I/f/z1d5JuhEOpEPfiEK53aIx0u0tKSor5paVlSbeK3UHBoQlujZrAoVLGV58+ffoM3Gtv3r1/F49D4/78ZWeHuHFoontpyIvpNtJHIM8oLiooKOIXE3eXqVPNubGpaHA1ySYc4E8R/uz52nriXSKe+Pjbp8+A/QaVsv31C2HvLAbddrsLnw8g8HPplcM9Jy+/oLCUFHinmrRvAqdp8glXKyNJ+Jt4IpF4B+newqKGXvJ1a+vLzj92vu0E3U6rlbg5+Ll0VwsP8aV37sjVahW3ZcUwyo4OWOPTtIGDP4RhufYM5PHE5odf0L29/QGb99anrZ1//vtb3O92WK3Gve70y6kcXi7CVfvceMxPGwh8eHhl5Qlkeu3Z88TmO3R/2cYKQTdk/h//uzPvdtkt1hSbuNMPp3JycihKnnIz4G691ULjVhr4lXDvSbAB6cZ8Axlu8nDb+YP0wrmA225xuVx7030UbhIyxR44lIlY0kLTShL0ygrHhvgI+f7KxR9//AsKfX1ucixGTlpcruNyc5vJajUjEUukclIvAI+l3Jubn35Kurf/BT08/nB+6v7IEHtG5FYeMZuSK1T7ghGLJTKWDdELC+FNLhKJ+Fd2VrW9DT18/eHK0vjYUH+fG/dr4WuP1k0pFLvpJu/bxGJZGE9eQ8EepZJhhlLwjY2vnBvmKC+ewXwR/kaf3w3LtSNng5tRccsefE/TtyXBEHGHAn5GqWxpaRnm4PG3b/+HdBOIFy9Wwd1FtpldTrNew7rPZRyduy2VbxxebS3WYAgiGAz4/X4zwluGV0jC17lYe/ni2epjdHcRucVsPJeMI0t4WxvN3TBVKpkM5uNqr88fCAZQ7Q8EAmZwS9Xykc3Eo132c2A/fojsLnZYHIe7nU4NS/KhlTzOAeH3B4PBsMvVqZJKe0ZGoKE/ebL+5s3rl89WnwB7eZetqqs7cjfV3oGFsqenmJNPSPjIbmck5HKqVTA5H12EBf6jl69eEjVhp9xJ+dG5cVrCpNyMymy1ARz6mwfdYQLHNcXoGG5QLOHyjexR7Gdz8qPMt3KPmkE3TPNgBeZ0425nGDf0+/vJ0cjY1Ozs/PziytLi4vL36WbhFHWUCaf3udXWZOABWxjh/f14eALTxLF7E9MzCwu4RZhi77qpIw0ZwGFCi2Ruu3AXbrXhEVso3N9/d2BwcCgWI/DZ+YUD033E7jsyRTvNHRwnd2hT8gC28iC4AT44CPDxqdn55ROQbgLvSO1xsmG2pOTQy31egJOUj4xNzC+dhHSDG+Awo/tOrkrJrQ6YO3kBPjCEZb54sJuijgGuRDj9p3CbDR/98XiGYiz8JKQb3XfkSnaxtQ+us1r30m12h9MVc/vJnPskuKsBzrn3yVU6g3kP3IpwJ7vEgcLZx+bxqGMIPlYK/Z9yla5Tb9ibcrudfQjBCe5O7a6bPcU4HjhmHPchOtrlsju7cI1WpzNgoVto2mZDOtk57u02dHZqSOPcZR8HvKAEMw7rBoVCIWttbb1D7x62kamW2YKfcGVus5qM+LMgGlxodHfvso/BnV9ULrwjo2kZRGurVNp6h8zFvwv2fmQy6fWdOp2OsPH6jtFNFZVXNgIY1ghsNImamluYA+TkeALUWs2JcOcXV1bX1OGiDNUt7ONNwtvKg+RqtVa7yz5mN8WvrBKwcAghefIQH8y6zTAH09mpDMKlx+qmSiurBTW1hH2rob6+nnsyS0gzfxk0XVJwnGyKqsSM46PAt4Q362+inIWL/tot5Rexjytcunh88OqamlqIupsYXMqFoqYDxUYjvm3h84sgsrIyL54/JjdVUVFZVSWAauHgJO1Q5U1imj7YTbeUFPMhii5cuHD+3HG5qfIKiCoBfMTOOuAC6gDe1NRKHySn6ZqKkuJifkHe9fPnj5G9N8BcW3Pjxo2a2puNTU1istf5PZ2uLishbt716+fPnQw3VVt7Q1CNx8s1taKmpvZ29jRiD53uKC8thuAX4WPbl8+fDDYlEODhMsprRE1t7e3wi9i5SaNAICguYqPgwsVL2ZmZJ8RNVVcIGhpqAH+jViRrUyja2hDO7ekrgV2Yn59fUFCYn3vhwsXLl08Kmyorr29sbKiprKi+IWqVyeQKls4WDLgL8ScSgJ7Hu3btUuaVE+Om0N1YV15eXi0Ute7KkQ5VIxCUZGfn8HLz8nJ517OuZZ4cNpVxs76xrqws53qOUChtxamtXI7wtjaFXA71nY3wvDwe7/oPmSfsp/hrS0v4WdnXyYPvsLJAuRzQMrkM3IKSHITn8qiTGpDvlBvXFjIhuqkTHwgHt1xO3NRpCqEQ3dRZnMVZnMVZ/L/i/wB7m2rA' }
/** The drop, from its lip to where it goes under the planting at the pond. */
const LIP: V3 = [4.1, -2.9, Z(13)], FOOT: V3 = [14.6, 2.1, Z(2.4)], HALF = 1.0
const ux = 0.903, uy = 0.43
/** A place by metres along the drop from its lip, to its right as one looks up it (north), and height. */
const beside = (t: number, right: number, h: number): V3 => [LIP[0] + ux * t - uy * right, LIP[1] + uy * t + ux * right, Z(h)]
{
  const cut = mouth(LIP, FOOT, HALF, 4, 3.4, 5, fine ? 0 : 0.5)
  const front = (x: number, y: number) => (x - LIP[0]) * ux + (y - LIP[1]) * uy
  rock(RELIEF, heights(RELIEF, -LIFT), {
    h: fine ? 0.5 : 0.8, faces: fine ? 13500 : 2300, out: fine ? 0.6 : 0.8, lip: 0.9, fold: fine ? 0.6 : 0.45, bore: cut,
    weight: ([x, y, z]) => (front(x, y) > -9 && z > Z(4) ? (fine ? 7 : 6) : x < -30 ? 0.3 : 1),
  }, (c, n, under) => {
    const [x, y, z] = c, q = noise(x * 0.9 + 3, y * 0.9 + z * 0.6), t = front(x, y)
    if (t > -5.2 && t < 0.4 && cut(x + n[0] * 0.3, y + n[1] * 0.3, z + n[2] * 0.3) < 0 && z > Z(12.6)) return wood
    // The crown is all vines; below it every ledge is grass, with vines hanging over its edge and the folded rock under them.
    const broad = noise(x * 0.28 + 1, y * 0.28 + 5)
    if (z > Z(16.2) && n[2] > -0.3) return broad > 0.7 ? grass : vine
    if (n[2] > 0.5) return broad < 0.3 || (z > Z(13.3)) ? vine : grass
    if (n[2] < -0.35) return stone
    return under < 0.9 + 1.3 * (q - 0.3) || (z > Z(13.3) && q > 0.42) ? vine : stone
  }, fine ? 34 : 50)
}
// Boulders: round the mouth of the tunnel, down the left of the drop beside the mill, and piled at its foot.
const PILE: [number, number, number, number][] = [
  [0.4, -2.3, 13.5, 0.85], [0.3, 2.3, 13.4, 0.9], [0.1, -2.1, 14.9, 0.8], [0.1, 2.2, 14.8, 0.8], [0.2, -0.8, 16.2, 0.8], [0.2, 0.9, 16.3, 0.85], [0.9, 3.7, 13.3, 0.8], [0.9, -3.8, 13.3, 0.9],
  [7.6, -4.4, 10, 0.8], [8.4, -3.9, 8.6, 0.9], [9.1, -3.2, 7, 1.0], [9.5, -2.4, 5.4, 1.0], [9.6, 2.2, 5.3, 1.1], [9.9, 3.8, 4.8, 1.1], [9.7, 5.3, 4.8, 0.9],
  ...(fine ? ([[0.8, -3, 12.8, 0.6], [0.8, 3, 12.9, 0.55], [0.2, -2.8, 15.9, 0.6], [0.2, 2.9, 15.8, 0.6], [0.1, 0, 16.6, 0.6], [6.8, -5, 10.8, 0.6], [8, -5, 9.5, 0.55], [8.9, -4.2, 7.7, 0.6], [9.5, -3.4, 5.9, 0.7], [10, -1.9, 4.2, 0.8], [10, 1.8, 4, 0.9], [9.3, 2.9, 6.3, 0.75], [9.4, 4.5, 6, 0.7], [10.6, 2.9, 3.9, 0.7], [10.8, 4.7, 3.8, 0.75], [10.2, 6.6, 4.2, 0.8]] as [number, number, number, number][]) : []),
]
PILE.forEach(([t, r, h, s], i) => boulder(grey, beside(t, r, h), [s * 1.05, s, s * 0.85], i + 1, fine && s > 0.75))
// Azaleas on the ledges and along the pond.
if (fine) for (const [i, [t, r, h, s]] of ([[2.6, 3.4, 12.6, 0.6], [3.4, 5, 11.7, 0.55], [7.6, 3, 9.1, 0.7], [7.4, 4.6, 9, 0.75], [7.8, 6.2, 9, 0.65], [3, -2.6, 12.5, 0.6], [4.8, -3.6, 11.5, 0.6], [10.9, -3.2, 3.9, 0.8], [11.2, -1.9, 3.7, 0.75], [11, 6, 4.2, 0.9]] as [number, number, number, number][]).entries()) boulder(i % 3 === 2 ? vine : bloom, beside(t, r, h), [s, s * 0.9, s * 0.75], i + 40, false)
drop(LIP, FOOT, HALF, { water: white, side: wood }, fine)

// The flume's open loop round the mountain, before the drop.
channel([[-22.6, -3.2], [-21.1, 1.5], [-18.4, 4.5], [-10, 8.4], [-0.7, 12.7], [2.4, 13], [5.2, 11.7], [7, 8.6], [6.8, 5.4]], Z(11.5), 0.8, { water: fine ? teal : grey, kerb: wood })

// ------------------------------------------------------------------------------------- the mill at the pond
mill({ front: [18.2, -2.8, Z(3)], look: [0.903, 0.43], half: 3.0, depth: 9.6, ridge: [[0, Z(9.3)], [2, Z(9.35)], [4, Z(10.2)], [6, Z(11.2)], [8, Z(12.2)], [9.6, Z(12.9)]], eaves: [[0, Z(6.1)], [3, Z(6.5)], [6, Z(7.5)], [9.6, Z(9)]], banner: [Z(5.9), 4.2, 0.72] },
  { wall: wood, roof: shingle, frame: teal, vine, bloom: grass, sign: purple, letters: white, dark: wood, edge: teal }, fine)
if (fine) {
  // The wrought-iron flower of the weathervane.
  const p: Place = (u, v, w) => [17.6 - uy * u + ux * w, -3.1 + ux * u + uy * w, Z(9.2) + v], s = new Pen()
  s.moveTo([0, 0]).lineTo([0, 1.9]).moveTo([-0.45, 0.35]).lineTo([0.45, 0.35])
  for (const k of [-1, 1]) s.moveTo([0, 0.6]).cubicTo([k * 0.5, 0.7], [k * 0.45, 1.2], [k * 0.05, 1.15], 5).moveTo([0, 1.15]).cubicTo([k * 0.35, 1.2], [k * 0.3, 1.65], [0, 1.85], 5)
  strokes(wood, s.paths, { width: 0.05, depth: 0.05, place: p, back: true })
}

// ------------------------------------------------------------------------------------------- Tiana's Foods
tower([10.3, 9.1], Z(6.5), 108, { wood, roof: wood, panel: white, letters: wood, bars: wood, tiara: white }, fine, false)

// ------------------------------------------------------------------------ the entrance: barn, gallery, hall
/** A frame on a front: u to the reader's right, v up, w toward the reader. */
const front = (x: number, y: number, nx: number, ny: number): Place => (u, v, w) => [x - ny * u + nx * w, y + nx * u + ny * w, v]
/** A gabled roof along w, from its front at w = `w1` back to `w0`: ridge and eaves with a little thickness. */
function gable(at: Place, u0: number, half: number, ridge: number, eave: number, w0: number, w1: number, roof: Part, under: Part, edge?: Part) {
  for (const k of [-1, 1]) {
    const q = [at(u0, ridge, w1), at(u0 + k * half, eave, w1), at(u0 + k * half, eave, w0), at(u0, ridge, w0)], o = at(k, 0, 0), z = at(0, 0, 0), n: V3 = [o[0] - z[0], o[1] - z[1], half / (ridge - eave)]
    face(roof, q, n); face(under, q.map(([x, y, h]): V3 => [x, y, h - 0.2]), [-n[0], -n[1], -n[2]])
    face(roof, [q[1], q[2], [q[2][0], q[2][1], q[2][2] - 0.2], [q[1][0], q[1][1], q[1][2] - 0.2]], [n[0], n[1], 0])
    for (const w of [w0, w1]) { const a = at(u0, ridge, w), b = at(u0 + k * half, eave, w), d = edge && w === w1 ? 0.34 : 0.2, f = at(0, 0, w === w1 ? 1 : -1); face(edge && w === w1 ? edge : under, [a, b, [b[0], b[1], b[2] - d], [a[0], a[1], a[2] - d]], [f[0] - z[0], f[1] - z[1], 0]) }
  }
}
const FLOOR = 0
{
  // The yellow barn with the main entrance.
  const at = front(-33.8, 16.2, -0.46, 0.888), back = -8.5, H = 3.05, R = Z(9.5), E = Z(6), box = (p: Part, u0: number, u1: number, z0: number, z1: number, w0: number, w1: number) => {
    plate(p, rect(u0, z0, u1, z1), w0, w1, at, true); }
  plate(yellow, [[-H, FLOOR], [H, FLOOR], [H, E + 0.25], [0, R - 0.15], [-H, E + 0.25]], back, 0, at, true)
  gable(at, 0, H + 0.5, R + 0.1, E - 0.3, back - 0.2, 0.7, shingle, wood, teal)
  // The lean-to along its west side, set back.
  plate(yellow, [[H, FLOOR], [H + 3.2, FLOOR], [H + 3.2, Z(3.4)], [H, Z(4.9)]], back, -1.4, at, true)
  const q = [at(H, Z(5.3), -1), at(H + 3.7, Z(3.5), -1), at(H + 3.7, Z(3.5), back - 0.2), at(H, Z(5.3), back - 0.2)], n = at(1, 0, 0), o = at(0, 0, 0)
  face(shingle, q, [n[0] - o[0], n[1] - o[1], 2]); face(wood, q.map(([x, y, h]): V3 => [x, y, h - 0.18]), [o[0] - n[0], o[1] - n[1], -2]); bar(teal, at(H, Z(5.18), -0.98), at(H + 3.7, Z(3.38), -0.98), 0.12, 0.3)
  // The dovecote astride the ridge, with a small one on top of it.
  for (const [w, z0, z1, r] of [[0.68, R - 0.9, Z(11.7), 1.1], [0.36, Z(12), Z(12.7), 0.66]]) {
    plate(yellow, [[-w, z0], [w, z0], [w, z1], [0, z1 + w * 0.75], [-w, z1]], -2.9 - w, -2.9 + w, at, true)
    gable(at, 0, r, z1 + w * 0.75 + 0.14, z1 - 0.2, -2.9 - w - 0.3, -2.9 + w + 0.3, shingle, wood)
  }
  plate(wood, rect(-1.6, FLOOR, 1.6, Z(3)), 0, 0.05, at, false, !fine)
  // A pergola of rafters over the door.
  if (fine) {
    for (const u of [-H, H]) box(teal, u - 0.16, u + 0.16, FLOOR, E + 0.1, -0.1, 0.09)
    for (const u of [-1.72, 1.72]) box(teal, u - 0.14, u + 0.14, FLOOR, Z(3.2), 0, 0.12)
    box(teal, -1.86, 1.86, Z(3), Z(3.28), 0, 0.12)
    bar(wood, at(-3.3, Z(4.45), 1.5), at(3.3, Z(4.45), 1.5), 0.22, 0.26)
    for (let i = 0; i < 12; i++) bar(wood, at(-3.2 + i * 0.582, Z(4.75), -0.1), at(-3.2 + i * 0.582, Z(4.55), 2.05), 0.12, 0.2)
    for (const u of [-2.6, 2.6]) bar(wood, at(u, Z(3.3), 0.1), at(u, Z(4.4), 1.45), 0.18, 0.2, false)
    // MAIN ENTRANCE on its plaque.
    plate(white, [[-1.2, Z(3.42)], [1.2, Z(3.42)], [1.36, Z(3.68)], [1.2, Z(3.94)], [-1.2, Z(3.94)], [-1.36, Z(3.68)]], 0, 0.12, at)
    write(wood, 'MAIN ENTRANCE', { mid: [0, Z(3.68)], h: 0.27, weight: 0.05, room: 2.2, place: (u, v, w) => at(u, v, w + 0.12), fine: false })
    // The loft window between green shutters.
    box(white, -0.56, 0.56, Z(5.05), Z(6.95), 0, 0.08); box(wood, -0.44, 0.44, Z(5.15), Z(6.83), 0.02, 0.1); box(white, -0.44, 0.44, Z(5.95), Z(6.03), 0.05, 0.12)
    for (const s of [-1, 1]) box(teal, s * 0.98 - 0.38, s * 0.98 + 0.38, Z(5.05), Z(6.95), 0, 0.1)
    bar(wood, at(0, Z(8), 0), at(0, Z(8), 1), 0.26, 0.3); plate(lantern, rect(-0.2, Z(7.2), 0.2, Z(7.62)), 0.5, 0.9, at, true); bar(wood, at(0, Z(7.62), 0.7), at(0, Z(7.9), 0.7), 0.1); 
    for (const s of [-1, 1]) for (const z of [Z(10.9), Z(11.5)]) box(wood, s * 0.28 - 0.1, s * 0.28 + 0.1, z - 0.14, z + 0.14, -2.3, -2.2)
  }
}
{
  // The gallery of the queue, five painted panels long, with a gable over its east end.
  const at = front(-23.9, 15.5, -0.373, 0.928), L = 5.4, G = -3.1, g = 2.35, F = 1, back = -5.5
  plate(wood, rect(-L, FLOOR, L, Z(3)), back, 0, at, true); plate(wood, rect(-L, Z(3), L, Z(6.4)), back, -1.6, at, true)
  gable(front(-23.9 + 0.373 * 2.6, 15.5 - 0.928 * 2.6, 0.928, 0.373), 0, 3.3, Z(8.2), Z(6.3), -L - 0.2, L + 0.1, shingle, wood)
  gable(at, G, g + 0.55, Z(8.9), Z(6.1), back, F, shingle, wood, teal)
  const P: [number, number][] = [[-5.4, -3.2], [-3.05, -0.85], [-0.7, 1.35], [1.45, 3.35], [3.45, 5.35]]
  for (const u of [-5.3, -3.1, -0.75, 1.4, 3.4, 5.3]) bar(wood, at(u, Z(2.9), 0), at(u, Z(6.35), 0), 0.34, 0.34, false)
  bar(wood, at(-L, Z(2.95), 0.02), at(L, Z(2.95), 0.02), 0.26, 0.34); bar(wood, at(-L, Z(6.2), 0), at(L, Z(6.2), 0), 0.3, 0.34)
  bar(wood, at(G - g, Z(6.2), 0.12), at(G + g, Z(6.2), 0.12), 0.3, 0.34); bar(wood, at(G, Z(6.2), 0.12), at(G, Z(8.7), 0.12), 0.3, 0.3, false)
  if (fine) for (const s of [-1, 1]) bar(wood, at(G + s * 0.15, Z(6.35), 0.12), at(G + s * 1.15, Z(7.25), 0.12), 0.18, 0.18, false)
  P.forEach(([a, b], i) => {
    const m: Place = (u, v, w) => at(a + 0.12 + u * (b - a - 0.24), Z(3.15) + v * 1.35, 0.1 + w)
    plate(fine ? [teal, teal, purple, yellow, bloom][i] : yellow, rect(0, 0, 1, 1), -0.05, 0, m, true)
    if (!fine) return
    // Not a copy: the ribbons of colour that run through the paintings, and one plain mass for the subject of each.
    const wave = (v: number, k: number) => (u: number) => v + 0.07 * Math.sin(u * 7 + k + i), band = (p: Part, v0: number, v1: number, k: number, w: number) => { const f = wave(v0, k), h = wave(v1, k + 0.4), n = 8; for (let j = 0; j < n; j++) face(p, [m(j / n, Math.max(0, f(j / n)), w), m((j + 1) / n, Math.max(0, f((j + 1) / n)), w), m((j + 1) / n, Math.min(1, h((j + 1) / n)), w), m(j / n, Math.min(1, h(j / n)), w)], [-0.373, 0.928, 0]) }
    band(yellow, 0.72, 0.82, 0, 0.015); band(bloom, 0.82, 0.9, 0.3, 0.015); band(white, 0.62, 0.68, 0.6, 0.015)
    band(i === 1 ? grass : [yellow, vine, bloom, purple, teal][i], 0.12, 0.24, 2, 0.015); band(i % 2 ? bloom : purple, 0.02, 0.1, 2.4, 0.015)
    plate([yellow, vine, yellow, white, grass][i], Array.from({ length: 10 }, (_, j): Pt => [0.5 + 0.26 * Math.cos(j * 0.628), 0.42 + 0.17 * Math.sin(j * 0.628)]), 0, 0.02, m, false, false)
    if (i) { bar(wood, at(a - 0.05, Z(4.35), 0.2), at(a - 0.05, Z(4.35), 0.5), 0.07); bar(wood, at(a - 0.05, Z(4.3), 0.5), at(a - 0.05, Z(4.12), 0.5), 0.24); bar(lantern, at(a - 0.05, Z(4.12), 0.5), at(a - 0.05, Z(3.72), 0.5), 0.2) }
  })
  // The turret behind the gable, under its tall shingled cap, and the pelican that turns with the wind.
  const c = at(G, 0, -2.2), sq = (r: number, z: number): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const p = at(G + a * r, 0, -2.2 + b * r); return [p[0], p[1], z] })
  const a = sq(0.95, Z(7.4)), b = sq(0.95, Z(9.5)), e = sq(1.25, Z(9.4)), tip: V3 = [c[0], c[1], Z(11.9)]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, w: V3 = [a[i][0] + a[j][0] - 2 * c[0], a[i][1] + a[j][1] - 2 * c[1], 0]; face(yellow, [a[i], a[j], b[j], b[i]], w); face(shingle, [e[i], e[j], tip], [w[0], w[1], 1]) }
  face(wood, e, [0, 0, -1])
  if (fine) { bar(wood, [c[0], c[1], Z(11.8)], [c[0], c[1], Z(13)], 0.06); bar(wood, at(G - 0.35, Z(12.5), -2.2), at(G + 0.35, Z(12.5), -2.2), 0.05); plate(wood, [[-0.24, 0], [0.12, 0.02], [0.2, 0.42], [0.1, 0.62], [0.02, 0.36], [-0.1, 0.3]], -0.03, 0.03, (u, v, w) => at(G + u, Z(12.95) + v, -2.2 + w), true) }
}
{
  // The loading hall behind them, and the exit's shed.
  const at = front(-33.1, 9, 0.06, 0.998)
  plate(wood, rect(-4, FLOOR, 3.7, Z(4.2)), -13, 0.6, at, true); plate(wood, [[-4, Z(4.2)], [3.7, Z(4.2)], [1.4, Z(7.4)]], -13, 0.6, at, true)
  for (const [u0, z0, u1, z1] of [[1.4, 7.6, -4.4, 4.1], [1.4, 7.6, 4.1, 4.6]]) { const s = Math.sign(u1 - u0), q = [at(u0, Z(z0), 0.8), at(u1, Z(z1), 0.8), at(u1, Z(z1), -13.2), at(u0, Z(z0), -13.2)], n = at(s, 0, 0), o = at(0, 0, 0); face(shingle, q, [n[0] - o[0], n[1] - o[1], 1.5]) }
  const e = [[-45.6, -8.8], [-38, -9.8], [-37, -4.2], [-41.6, -3.7], [-41.2, -0.4], [-45.9, 0]] as Pt[]
  block(wood, shingle, e, FLOOR, Z(4.6))
}

// ------------------------------------------------------------------------------- the show building behind
block(grey, grey, [[-58.4, -18.9], [-87, -18.9], [-86.9, -31], [-87.1, -38.7], [-96.5, -46.9], [-85.5, -58.7], [-79.1, -53], [-58.1, -53], [-57.9, -37]], FLOOR, Z(11.8))
block(grey, grey, [[-79, -42], [-69, -42], [-69, -38], [-79, -38]], Z(11.8), Z(13.8))
{
  // The long slope of roof between it and the mountain.
  const T: V3[] = [[-57.9, -37, Z(5.5)], [-30.7, -24.1, Z(6)], [-34.9, -16.7, Z(9.3)], [-58, -28.7, Z(9.3)]], out: V3 = [0.43, -0.9, 0]
  face(grey, T, [0, 0, 1]); face(grey, [T[0], T[1], [T[1][0], T[1][1], FLOOR], [T[0][0], T[0][1], FLOOR]], out); face(grey, [T[1], T[2], [T[2][0], T[2][1], FLOOR], [T[1][0], T[1][1], FLOOR]], [0.87, 0.5, 0])
}

// ----------------------------------------------------------------------------- the ride's sign on the lane
if (fine) {
  const at = front(18.4, 31.4, -0.985, 0.174), z = Z(4.55), B: Pt[] = [[-1.42, -0.75], [-0.7, -0.86], [0, -0.8], [0.7, -0.86], [1.42, -0.75], [1.6, 0.42], [1.06, 0.5], [0.86, 0.95], [0, 1.08], [-0.86, 0.95], [-1.06, 0.5], [-1.6, 0.42]]
  const S: Place = (u, v, w) => at(u, z + v, w)
  plate(teal, B.map(([u, v]): Pt => [u * 1.07, v * 1.1]), -0.08, 0.04, S, true); plate(purple, B, -0.06, 0.08, S, false)
  const on: Place = (u, v, w) => S(u, v, w + 0.08), nib = (paths: Pt[][], width: number, part = teal) => strokes(part, paths, { width, depth: 0.03, place: on, flat: true })
  write(white, "TIANA'S", { mid: [0, 0.63], h: 0.18, weight: 0.03, room: 1.02, place: on, fine })
  // The two big words, their strokes' middles traced from the photo of 6 January 2025, in its pixels.
  const w = new Pen(), n = 5
  w.moveTo([660, 575]).lineTo([660, 717]).lineTo([692, 717]).cubicTo([748, 717], [748, 640], [692, 640], n).lineTo([662, 640]).moveTo([692, 640]).cubicTo([735, 640], [735, 575], [690, 575], n).lineTo([650, 575])
  w.moveTo([762, 720]).lineTo([814, 578]).lineTo([866, 720]).moveTo([752, 672]).quadTo([780, 694], [832, 680], 3)
  w.moveTo([762, 527]).cubicTo([850, 512], [905, 560], [918, 655], n).lineTo([918, 720]).moveTo([918, 655]).cubicTo([930, 540], [990, 520], [1084, 541], n)
  w.circle([1066, 650], 76, 76, 18).moveTo([1190, 575]).lineTo([1190, 660]).cubicTo([1190, 742], [1286, 742], [1286, 660], n).lineTo([1286, 575])
  w.moveTo([436, 936]).lineTo([494, 772]).lineTo([540, 890]).cubicTo([570, 985], [620, 1012], [700, 998], n).moveTo([440, 884]).lineTo([540, 884])
  w.moveTo([560, 800]).quadTo([575, 785], [612, 787], 3).cubicTo([722, 787], [722, 934], [612, 934], n + 1).lineTo([597, 934]).lineTo([597, 790]).moveTo([718, 780]).lineTo([767, 934]).quadTo([800, 770], [858, 748], 4)
  w.moveTo([926, 790]).lineTo([878, 790]).lineTo([878, 936]).lineTo([926, 936]).moveTo([878, 862]).lineTo([918, 862]).moveTo([968, 942]).lineTo([968, 792]).lineTo([1040, 938]).lineTo([1040, 786]).moveTo([1076, 794]).lineTo([1150, 794]).moveTo([1112, 794]).lineTo([1112, 942])
  w.moveTo([1172, 762]).quadTo([1190, 790], [1190, 860], 3).cubicTo([1190, 958], [1282, 958], [1282, 860], n).lineTo([1282, 792]).moveTo([1330, 792]).lineTo([1330, 890]).cubicTo([1322, 985], [1260, 1018], [1168, 1008], n).moveTo([1322, 792]).lineTo([1348, 792]).cubicTo([1402, 792], [1402, 870], [1348, 870], n).lineTo([1398, 946])
  w.moveTo([1494, 798]).lineTo([1442, 798]).lineTo([1442, 946]).lineTo([1494, 946]).moveTo([1442, 874]).lineTo([1486, 874])
  const px = ([u, v]: Pt): Pt => [(u - 962) * 0.00205, (745 - v) * 0.00205]
  strokes(white, w.paths.map((q) => q.map(px)), { width: 0.054, depth: 0.03, place: on, flat: true })
  plate(bloom, ([[1012, 678], [1066, 712], [1120, 678], [1090, 682], [1104, 650], [1080, 662], [1066, 618], [1052, 662], [1028, 650], [1042, 682]] as Pt[]).map(px), 0, 0.03, on, false, false)
  const curl = new Pen()
  for (const k of [-1, 1]) curl.moveTo([k * 1.12, -0.42]).cubicTo([k * 1.5, -0.1], [k * 1.42, 0.3], [k * 1.0, 0.32], 7).moveTo([k * 0.72, 0.42]).cubicTo([k * 1.0, 0.45], [k * 0.75, 0.72], [k * 0.62, 0.66], 5).moveTo([k * 0.95, -0.5]).cubicTo([k * 0.85, -0.7], [k * 0.6, -0.72], [k * 0.38, -0.66], 5)
  nib(curl.paths, 0.035)
  // Two posts of twisted stems, each bent over a hanging lily.
  for (const k of [-1, 1]) {
    bar(teal, at(k * 1.95, Z(2), 0), at(k * 1.88, Z(5.6), 0), 0.24, 0.24, false); bar(teal, at(k * 1.88, Z(5.55), 0), at(k * 1.72, Z(6), 0), 0.2); bar(teal, at(k * 1.76, Z(5.95), 0), at(k * 1.5, Z(5.72), 0.04), 0.18)
    boulder(bloom, at(k * 1.42, Z(5.5), 0.06), [0.17, 0.17, 0.26], 1, false); boulder(teal, at(k * 1.46, Z(5.72), 0.05), [0.2, 0.2, 0.14], 2, false)
    for (const v of [-0.5, 0.25]) bar(teal, at(k * 1.6, z + v, 0), at(k * 1.93, z + v + 0.14, 0), 0.07)
  }
}

// ------------------------------------------------------------------------------------------------ writing
const parts = [stone, grey, vine, wood, yellow, white, ...(fine ? [grass, bloom, shingle, teal, purple, lantern] : [])]
for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
/** The face over the pond is floodlit from below after dark, the crown most. */
const lit = (p: V3, n: V3) => { const x = p[0] + ANCHOR[0], y = p[1] + ANCHOR[1], t = (x - LIP[0]) * ux + (y - LIP[1]) * uy; if (t < -12 || p[2] < Z(2)) return 0; return Math.max(0, 0.15 + 0.5 * (n[0] * ux + n[1] * uy)) * Math.min(1, (t + 12) / 9) }
const spec = (name: string, c: number, r = 0.9) => ({ ...finish(name, c, r) })
const id = 'dlr-tianas-bayou-adventure', glb = writeGlb(id, [
  { part: stone, material: { ...spec('bayou-rock', 0xb0794f), floodlight: lit } },
  { part: grey, material: { ...spec('boulder', 0xb1aa9d), floodlight: lit } },
  { part: vine, material: { ...spec('vines', 0x67854d), floodlight: lit } },
  { part: wood, material: spec('bayou-wood', 0x64493c) },
  { part: yellow, material: spec('barn-yellow', 0xd9a441) },
  { part: white, material: spec('cascade', 0xeeece4) },
  ...(fine ? [
    { part: grass, material: { ...spec('ledge-grass', 0x99a552), floodlight: lit } },
    { part: bloom, material: { ...spec('blossom', 0xc993a6), floodlight: lit } },
    { part: shingle, material: spec('shingle', 0x94705a) },
    { part: teal, material: spec('bayou-teal', 0x5d9180) },
    { part: purple, material: spec('banner-purple', 0x5d4678) },
    { part: lantern, material: finish('neon-lantern', 0xe8d9a4, 0.6) },
  ] : []),
])
const file = `models/${id}${fine ? '.detail' : ''}.glb`
await Bun.write(new URL(`../${file}`, import.meta.url), glb)
console.log(file, parts.reduce((s, p) => s + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map((p) => p.triangles).join(' '))
