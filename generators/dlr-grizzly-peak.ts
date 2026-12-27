/**
 * Grizzly Peak, Disney California Adventure, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-grizzly-peak.ts [low|detail]
 * Writes models/dlr-grizzly-peak.glb and .detail.glb. Meshing by dlr-big-thunder-rock.ts.
 *
 * The granite mountain of 2001 whose summit is a roaring bear, head up and jaws open to the south-south-west, on its hill with
 * the raft river of Grizzly River Run round it and the waterfalls on the side of the lane.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, bearing 0.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023: the hill every 0.6 m from its ground and
 *   lowest returns (HILL) and the top of the bear every 0.5 m (BEAR). Highest return 74.25 m NAVD88, 33.9 m over y = 0.
 * - OpenStreetMap (ODbL): the river (RIVER), the streams of the falls, the outcrops.
 * - Four photographs with a camera fitted to each, by hand-picked points: errors of 2 to 10 pixels at 1000 wide for the one from
 *   the north-west, up to about 60 for the others, so they confirm the shape but not the height.
 * PUBLISHED: 110 ft (33.5 m) on fan sites, which fits the lidar; Designing Disney says 150 ft, which does not.
 *
 * ESTIMATED
 * - What the lidar cannot see from above: the throat and the underside of the jaw (CHIN), the open mouth, the fullness of
 *   the snout and the jaw's tip, from the photos of the south-east and north-west, to about 1 m. The ear is about 1 m sharper.
 * - The slabs: their run, size and three tones are after the photos, each single crack is invented.
 * - Which slopes are bare rock and which are planted: from OSM, steepness and photos; trees hide most of the lower hill, and
 *   the lidar's ground under them is thin on the plateau south of the bear.
 * - Water: river levels are medians of few returns, to about 0.5 m; the falls follow OSM's streams, about 1 m wide.
 * - Colours from photos of 2005 to 2015; no newer open photo shows the summit well. The ride closes for work on 11 January 2027.
 * METAL AND GLASS: none.
 * LEFT OUT: the trees (the lower rock shows more than it does in the photos), the Eureka mill, its wheel and the timber lift hill,
 * which stand apart to the west, rafts, railings, tunnels (the river ends at the rock), the geysers and fences.
 * NIGHT: dark; no open night photo was found.
 * TERRAIN: y = 0 is NAVD88 40.3 m, the lane at the foot of the falls. The map's own terrain shows the hill without the bear.
 *
 * Photographs:
 * - Grizzly Peak, Disney California Adventure, A Guy Named Nyal, 2005-04-07, CC BY-SA 2.0: https://www.flickr.com/photos/nyalr/51993761740/ (the head from the south-east: jaws, slabs, colours)
 * - Grizzly Peak, Disney California Adventure, Anaheim, California, Ken Lund, 2015-05-05, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/17188717697/ (the bear from the south-east)
 * - The same title, Ken Lund, 2015-05-05, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/17209837459/ and https://www.flickr.com/photos/kenlund/17208472200/ (the falls)
 * - GrizzlyPeakRight fxwb.jpg, Elf (assumed by Commons), 2006-02-11, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:GrizzlyPeakRight_fxwb.jpg (the bear from the north-west)
 */
import { finish } from './palette'
import { Part, sub, writeGlb, type V3 } from './mesh'
import { dropSpecks, heights, noise, paint, sample, simplify, surfaceNets, type Relief } from './dlr-big-thunder-rock'
import { read } from './dlr-tianas-bayou-kit'
import type { Pt } from './lettering'

const fine = (process.argv[2] ?? 'low') === 'detail'

/** In the code, places are metres east and north of -117.9203, 33.8065, and heights are NAVD88; the output moves to the anchor and to y = 0. */
const ANCHOR: Pt = [36, 74], DATUM = 40.3

/** The hill without its trees and without the bear, and the top of the bear, both from the lidar. */
const HILL: Relief = { x0: 4.0, y0: 28.0, step: 0.6, nx: 111, ny: 171, base: 40.0, q: 0.1, b64: 'eNrt3PlTm/eZAHB2Ou3OdrvZTjfJeps23m6Tps1tN/HFDeY+xSEJdKJbIJCEEAgBQuhENxLi8IUPIMZg8O3E4NTE5Og2zk52JjNtp//MPs/3+0p6X3EYnGRnf9gnM/Yk8fDJ872f9/2+ycn5vxddnSR0Oh38qlB8D8JAv9Xa19vbazYajd0GAwOSUHwnYH9/v21wcNCGv8BvAwNEtJgB7OkBsKuzCwI91bf2+voYbdA+NDRkZzwA+/rMZrPJZOrpoSZ6arVSIf82mtUKWj9idvvQMHh2TJN6Fgu0aS/xenqIp/+2nnUguksMQH6WPhDNGATs1OvUamhQ2bMnF90z+oDE6DVDkt1der1GrVIpn9l7ipYyASSeQa9jPMkzjZOB/XBRK4Sll3pa4imfyeuP7i8GfDB8LCYjDlGdVkM90felRaOhUMjv85nJvNcjqFRKJe3fG0fIcT943eDBiFEqFdIDpmeJHiwi6EH/GYinkEvFB+LMB8JmppMRfy+uMybqdcilku9Ni0ZnZ6bAI4FrGngQ++eiB42zsxyvS6nQ6Q7AxWIH9M7PRoIW6iEHY/QAXuzAXPR8HDwCGg/sPQN3dhIigp6xm3AH8GLP4E2SsCBn+F/jJid7jUYDasCp1d8fR71kMokcoykV+x2Zz8YlMYyGTr1eq0Ztf7Ovx+yNRBN7/OgJiG3/SVSbmprC/DRU2x9nNFsjiZ29RCIRj08wXoTDMdr0maSxC84uCuDk+zq+GE1ma/92b3IyQTTqYXqRCJcj2pmpKdhsVUTb12HCZDKb+8CbpD8oSYNq1EMRWzMSCXA50M6cmZ3q1KoVHXIZxD45s7k/EmF6n+ES3AAQuMgO3JnZiB44mVQq3s9WBKdyFMPws1geZkeH39TUxvTUVCLB4fCPprgzU37CiUUi0X7GCnhmcwg9NocY/MTHjx8/2lhdmZ8jXpA1NOFfztL0/Eplhwy1/XDEc4dC4XAkxuIwMcCePPnjF48ebmwsziWAC7NnAnDozc5GwJOI2tsg9sEB6PCE0IvFsrWvvnry5RefbT3cWF2cQy6cmejJJHAk4uCBJhS0tu6Lc7gDQfRijJfW/gTaH7/47NNPSHtGMxz9I9SbTsYjgx0S0FpaeE/jtFrUAsGUl8AxQrTFx4//809/+uPnn336+JONtRVMLzyZ4jLe9FQyGXEpJQIBaA1P4zRaaMsAeiBGYrF4HDzQFhcfwDD54ovPUPt4/RZymeQYLjk9DcN2KhlxD0raBC28xob6p3EaaMwA40WisQn04Oc8ePDgD48ff/rZ1tYnjx6u3wduNszhksxChuFzD3YIBU28hvrap3BKSM8SYLxQNErSg+QePERva2tr8+OH6x/eXlteDHM4tgacCzheY31tTfXeXIcS8nMzXgi3gDg05uyDhw/R29zcfLj+0Yd31pavzWe0KFuD9pz2e10WgYDXUFdT/RROLpcrNcMB6oXCuOPEE8lF5MBbX1//8O4domV6joyUFDdNwj/Y19EKTVldXbW3JxaLpdIeygVg7uEGl0jO3iHp3bt3787t2zdWQLsUYXPM4M3EoEVMmrKqsnJPTiTGkA2nvAjlrt8D7g5Yt9ZWry0tXOFodJaztekJC6+eJPcUTtjeDosd14snZ2dv3IG4sboK2OL8hZlImM0ls3IDzs2rryNcafGenJCCCv84RgCWson45Mzs7Px1iHmMy+dnEhwNp9oOHDRmVeXpvTmBAEFhu8jnhxgfx/RgrMzg8oTr/YULF84SLZThpsnsZmvJCau4sa62prL8dElR/h4cn88HD1CPL8Nha6ZjZibBbUoqsL1kgnJVlWWniwv24pqbAeS38oUejw9AhptMzmBQbRqTC2RpLG9ywj3h7NM3QltWlJUW75ldU1NTc0tLS6vI6fF4vODBPktm+kwmEiwtEs9wU1NkiE44IazWFFeYn7c719AAYBOvReR0EQ/TixEvOZXiYhkuwubw/BZx2J0OK2g8wpU/lWtobGzk8YADz+vzBxgvkfGAG/dhIBdLa+Gw3++w2/v6+qxWq1Hf2MhwBXmn9uDq65FrBc5F0gtSj9WgkXDQ7/N54V+G4XQUY7Sgd3jI1pcKYxekx3D5ubtzMF1qCUc86D1cOiNRuhERLRoOBsf9PmjrIOFijDY6ZNPpKAbFUI9W3FiNXBFwJ3fjKiurqmtqea0ap5M0px/Tox7DJUK4FY6zuBgMkhhyfbr2dgDhcGXs0alhKlTgvCvMz921NSsq0ONwmF4YNr57H96+dXMtEQ6yOMaLxYKUE/AFgjaJsgs0uVhYh9McZsLuXFkZeo0cLgDpAffhgwe3M5zL5fYE0x5qDqsFOD4fPIVK1SFrF9RVV8A8L8rPyz2xK1cOXm2rxkE5D3LQnLDxrW88fMDmXO4g5h0mjUs0s0nOJ14HlFzANVGuIG/XzisuLSuvrKzl8QdZXIBwGx8/+vhGigsC58LjWgi0QMDrQM1sUgn5ra38NlkHVCXS9lbgynAm5J08vjNXSLwaHl/rYHF4jDizvvl488b1KywuRCMYcDocA5Zes7lb1QYLIKSnUCqVcpmgshyyK8Tsju3M5ReXolfL01hoej7CwXpxZmnj8Y3r15ayOOi4UMABHGimbpVcgKNFgJxSLqgsKyvBZSX3xLH3duYKS0pPl5XX8vkai3WQeKBFCHft2srKtWsM56EcqS5DDsfgIHBGg6oDDuuEg5IZudISkh1wR3fhwCuHzuPzTfgA2OnykeSiE4QDkHJewk3Q4plyJgMUriJRG+xgQoVC3SEVCMpLkMvPO3H8/R3Ty8f0Sstra3k86D+TxWIadpHkohNzoMFRbP3a9EQkFPIhN8FEEDmTQa9SAteOXFs7HAqkEnEpTHPgTgJ3ZAcuD7zS0tpa4vGaJCaTacBHV/851DYfMxECLqVNhF3Dg709eqUCNJqdEMotqUwGHnL5J48fe+/IO9u5XPCKCAdRB2CTRCKhZWOMaJ8zgR6Lcw33GkBox7JOyHgiKaQnKC0i2UHnvfvmNu4UcAUpjgTst5IUh9qXTDz2eFJaNAwDZxg5xATkvIPtKRZLoBIqhUXzBHTe74/swEF6BUVZHPVisfXNjPbll1dTHmge8IzEw5OOkGYIvUc8yh3bydvG1SEnotzZTZaW9ojmcbscxi6mKZGFFKFpRRKovAR5p06CV1BQdOSNHbmMV9cAWquItubMfQ63ddWTCeAcRoWEtGc75cADTtwG3KlT+QXFsDkcf3c7x06vDs9KrW0hhvuYw22xOVjIHAqppJ0EbU3oPRidYiEvL6+goPg0rDB5R7jecTJWCtMajxzN2pwhhttia1vz7OzAU8glIoZrYzS5XCZuqjpdXAzc6eK84+9y2vN90poFHK6ppaVzLBSNTU4Dt8XStlZjrPzAs8nlIophiFDr6JCL+PXl4J0GLZs7diI3D7xq1sSDzmtpdY5FE8npex9vceLO5Vgmwi6HrZtwZLDANJDK5R1atQK5krxcjBO/f+ON33I4SC+PcHUQaW7YGUPuPsd7cOcy17OZ9CQ7HCRQmEJq+DgVuIoSsGB8QnKv//Y3L/0ziwMPOdTqU5ygbzgWS16/d/8By3uQxcXCY/162nftYklHhwK2IaFQq+bX11SdhuxAe+/dN19/7Tc/fe65f8rmEGzAdROGikBoshMOPFbcy+Y8NqNMTEOOmlYLSwyvBqrY8jzYY2Ele+fN135z+LnnnvuHH9KRSbjCOmbSIdfcAtuzFLzk1TWOd+/OGkeLhQNjRhnMNIZTqrXa+sry8vKqKsKdgIXl7Tdee+WF537yDz/6AeVOApdfyAwVwrW0CtrEsm5TFDjwMnFnbe1MjOuNGfXUa5cCp9HrqsrLyvD0Uw4arGNH3379tVee/8mP//5HP/g74p08lZtbUF0NXk1NDeUEIpmsQ28aTl69vsaN+SwuNmbqURGtvb1DodZ3dUJyZeXAlWHPHX//6Fuvv/YCcD/+0Q9/kOLyCqsxKNfUzBdBrytVent0dilLm788mYlEHDgL4XCwdKj0XYYuKBPK4ShZWUaWzeO/f+v1V3/x/E//EYPh8vKLq6mHjdnEF6k0KpVKrdGPzl66vgqxtLgwn4pJrhfsR46MTam+q7tbXl1ZUVFRXV1ZcOrUSeinE8Ad/sVLL/385z//t9SimVdVxXBQmzSLoMM1GHpbdBafByzNs4PFJZPJWLBbJSPrplSl7+7pkUurKivr66srcZU+hYPzzVcPH/4l8Rgut6CKeqQUalZptOhptfre0dm5pSWuNn92ZuaTTEzGYmq5TCSCIjDiw5sTirqqKuAgOcwj79Tx428ePvzyLzFBNleFhRByLShh6Lt6rNOzc5cuXeJyZ1naJ3euzKo7ZDJSmCUn49SDnsvLhZ8L2qkTx4++iRx4qcYsqKQcaUwxw0FPGPtGZ2bn5uYu7ap98vDu8pBCgQ8MkJtM+NGrLMvPo0sm5Hj86Du/O8zm8guL0AOtvpHXJFZrtDodYD1GY98wef574dLlK1dSGpeD/JavXDwPLTwzTbsTvMoCOItRr7G29ujRt/7jZS5XAlVlTW1dPWan1uj0VDOZe63k0crZTHB6DmP97vL8JfCmJxOx2GRyOhkN+wow0KsFruro2797+eU0B5trUUkJlAmwZEKVLtboO7sM3T3k7YnFOj2zLbit+XD97nXiJeK0bk/GoqEiCPDKq2HtqMgHDsbKodQ5uqCopKy8huFUeoOB0Xot0JrsiEHxMz5+i6M9XH9wdwU8qKpjUINOJ5MT4FVUQJlXUAhzsKI0D7mXDv0sdY4uLCorr8INCDm9oRvmD6P12VlePDRO49bDTGysrz+4f3sF05uKxybiyWQcuKgTuKKC3ELIMu8IWwOuALSaGoYjmpHRrIPDrpQW9o+Pb/NAW79///ba4gXwJicmkkl85xeLjqGXi7MhF7UXn/8Zm8OBSRuzUQUTwIicxdJnBW6Eelgre9PeTYhbdzc2QLt/G+LGBxfBm0pzLpdTeboo95VX3nnnrZdfPvQCaCkul+FqKCc29BiZ5KzWfvvQ8KjL7cbiDn5LcwskFjG121CT3bhxffHi3PnpiYmpqclEIg7FmdNZUfTvMB5h/Tr04gvP/8vPcrgcevX4vAo4E9OU/QODduAAIponi1tYXKFBuIvnz0xOTk0lJxPjwI05lcW4NsPiBdwLLx5icWRVQQ87T40910uSGwBuaHhkdBQ1OOoxmN+/wPWAu4LcLHkKyHCj1b86jNxLh/71xRcPvZqp8AoqK6tSy0pjo7rbiJoFk7NRbgxTI89cqJbmFhY/uAqL+I0b8xcvzp2jXCIw7sfGtL935FeHyfJ86NChV19lZ1fJrGJMemaiWUFjOKbbiOdncxjnz8+ztGQIOCh1nY7CwmO//vXbb78L8UbmbEu5Srol4GBRd/aQprTaIDk6VsbTzUiDq0GQ15TkRUYoFAhE/B732Ki9uvDY++8dPXoEvDczXh6Lw/Sa1RpYvVCzoTbizIxI4vl84xzu3CwMj0k3BG64oMEu7yOesfr4MRDfO3bs6Lssrgi5anKSbmjAZbPTnNKGhh1j4xcuXIinOZ/PFwTF7WY41MJuGokEaolELOR1jzlH4GShaIDdIb+O9TwcCzzUasjRDz11ZydyRIPkLkMwHmhe73gUNTdLszIcefWB79tjIQ9wdjN6eDyvq+Jy5OyQ4po7Oo3IgTbscEaRuxyPUA1/apL+cKIlQRt3szn0JqKBsRHk1Kq2hvr6uroc9lgpKqFnFWzMhgZes0CMHnQcDMsUFyeaz52JhYVIBM+2wTSHLx6HHIQLjo0MD1IOvRxOdkUsDrITimUKoxW5UeAukNY8E8fn314viwuTCLE4iKGhsUQiGgn6R+xWs0HdRjjWS9K8AtwnqEe4JmG7VN6hsljtuKI4I/EzF1ADzuvlcKkngEE25xhzeaPRUMA/MmDuVovaWhsb2FoOJldUVEG6D5dpXhNqCpXFgpzT6YpE46hFxr1ZXNrzpbkx8md8oLls5i7QhM1Zb4DzMbnisgqcfXV1sKwQTQmczT6MD3HdkUic0bAoZzXmNm7M7wfMB/9NrhFbl07WJuQ3NzU2sl9wY3LFxfhQurIKNwWeVA6lmqrHYoHRgp3nGo9AMJpne2NmODda2MNul3PI1qXA19vNzU3ct/eoFZ9Grq4eF03U1NqelOck2wFa3ORW05zP58rivM4Rm7VLJhIK+C0tLc1crri4pASrMjhuQ9fxIDW1Vk844rnohkCC1XWrGY3LYe85h/qNwLUJBHwAs7gSytURTqFWQ1WiNxBuwD6U2n+yuNXVjJbm3F6anNfZbzRo5RJ81tnG386VYhEI8wOTQ03Xaei2kA12yOFkcZnGXJ3EKeAnjedzOdkcNqbZoNUqZFD7idrb+M3bOCgCK4CD8lWtw8v5cNhEzTY4jBwyWdrMZEaDBZnD+YDTa9UKOfUE/GyuDLSKGuRa1IxmohssTD3KuTnaanKSvInyZS01lPNZgFOpGE+YxRWXogbpQfWqZjgjcoODwxmOHTPkkkRgPJXddq5LBzWwsgO9dkHWRCijXA20pY62JZzHesk5c4TMBG4Eo0ng8OIkWdjYCzeL06Q9AXeslJZVpLgmonE5ZxYXCEZBIxd3IsB52PkRDDYG4PD2n5p43NvTRafLiFdd09TUDJq+E4sSEx7GmOzYntdL3rrhyz30vOSM5mNxfrLl4dVw4slkYu4dq1LKVdbgw0V1ijMjZ9vGQdvhO8Xk5ubmXfAiHreLzXkZLeFj0lMjx71jdRof9VRUkUeZHG7AZh91jpECgRHJ625/OPrkyZPP0YvgCTuLIzfnAuZOHZNeNldGOPL0TaLWQqls6IaTex/OuzTHrPluvD5AtL/9BTzKuTNTwesfnyBc1Ms0J3LczivHRz0VTc3NzRI11uZdpFDow1nuoFzq5zmRGw8nnzz569/+9ufPN5NxWP1x1dnGJbwGSA9vb+IT5KxXsLD5NILWgtlr0hyuKQ6aHaPBFIRxF1148s1f//qXP//Xp/fiYfDGxtxsLk44jwG/HdIClz1WcuBoBlpLi5BydB70DQwOI+dypT3KhZH781/+/A1wCeDGWBxssNSLe/A7AmhPMhWyuUbYl4RCCZeDs9Gwg6WNMtzEwpOvv/nmm6+/enwv4fd5sjj04vGoo5tcvdWqOuTbvssAjA+alHB6bExz3w7cGOEiEwuPnnz9319/tbV5F1dND4vz+eEvOJJ6vWZDF3A64LbfhG1paRUKRRKpDDc74IzGPoYb24m7sPFo68svP91cn4Z5je/2WJyf3Fjw9BrZXJbXClwbcgrCdTEc1D+E86Q5l8cXDCcuLGw8evToD+s3YVj6QqEM5yMcaA7g0NPRq7fZ755akRNLZArVDlxqmBPOHwxHpi+sbGxs3Lu5ksTMx5xOFkd2c4/DARx4ODR3uDWNr78JB6cifSfD2YaGCJdaM3CoeMeDkcjEzNWVmzdvriwn/W4sjNOcK3VYAa7bYOjs1OM3LtvvhLfy+ULg5B3I6btxqPRv47ywlHnG8ephAryVleXFKxNQyTlHMwMTPXK0deAnJ53YmmqlcqdLTsJ2MRxolSpYxQg3gNyIk8W5fSQ7clds5urVq4sLVya8np05b29PD+08WFh24ITt+M4IOFhVkBtgOEjPdzfdNaQx8RpxcmbuypUr5yb8Hmem69xjcCClnAc5A3Kane7z43scfEUFY4VwvSzOfTeTHqxSeKgOh5Mz58+fm4r5vWMszeXxpmJvrg1f5OAbMZVGn+agKCFcuqTyuT2w2UGZBScV2GCnElHgMpPcleEgOxwrsKxodryPgG8ySXaEM/VaBmxpzsfi0MMi1e8HLhrwe1l7r2t8PMW5zGSo7JJcTo6IcphdJ3BQANlsg3SosDwPOSv4sZL10ExYhzSXKxr1Mp3nMnXTabfLpxhiCeVgaG7nWOHBC3Pst7DsIBzTdajhp4i7XJVRSAGU4xuZzm6qIefK5twZxcXeC8jJIcp4HmhL1DRqlTJnV0+Kd0PBA64ftcFhF8P5uCBtuzEnR3P7/SHk8MWs2WSg2u5fmSgUUjGfj1clZCnOleK8Pu5ZE/6ZizUDmN0gyHDuPtS0kFrHHl9hKKT81tY2fPmtNfX3ZzjaUO6nRjAUiZCW7us1Uk0ul+5xoVEK+x7JTmuiXqbnPOzCY1cuRDVLL9XgWLTnXVuGU2q7WR5Tbz3FYxW5fb29ZGXGLwf2vijd1NQKe6xSqyMeBM2Olq57tedd0hD0Bb6r16DT7EfD+6GtsKUDZ8SPCPHjiP146+sf3WUaAp+TGwxUa3/qp5y8xsY2hRr2IHzAT8PEKr131j7C6+FrdI6AZjEY4PglwmsXT/0iohGfBug6WRwccfuZCef1XdxB+/Cjjz68e2dtmelDV69OJ5eDxufv4+uZxkaJCrmUhy+7egeGmYLEdy4bu3X77v37d+7cXFteZDwDcu3C1qwnKrtzuExTDz82MZn6BuzDLqYDZ89ytLWbt27fxruV15cX58hyY8CSVN7e2rwfLSdHoNBotMSj35mjBpzT7fFwl2YyONbW4JB048b168tX5y8GAvCPSb0th9z2x+WoNcQj30Yih5p9lGbnzeLwhfrqKp6Tlj6YvxhBDzFoyad+6sH65kODj3Ig0CPcKJ3FXi9347l5+yZwK8vXri0tfbCYBC6AHL+lpX7fGuPBCVCvRw84zqMqD6vjbt+8Ab12benq0tUPpghHtGZezgFCraFBquueniwutWy53as3iba8BMfAs1PJCeTUfH5L04E08NIBBZO8B7gxZmR68CNUN/PW69rq6vIy0RZTWgBSO6gGnkKBz/7UeKlHJhsYSXu9JhMc+h0OUpPPLC1BI37wwcL5s9NUc9l1TQfXcnI6SKGEH/JJxRKtjXpuN9EkIhF6wC0uXrmysHD5/PR0Ik5ys+tankXLwQ8GpVI8v4hEYoW2c8A2MoLXMk2dCml7WxvxvPFzF+fmzp07h1o8MA4tbOc3NeQ8S5BLPSIa0LLaTpsNN4lOpaIdby2KbDbinTs7O0u0CGijdvszauToSUMgAA4OaCSUCn4r/tUKnhO8BL5HI5rPDVobL+fZo53ciBQIpOipcA9TKppJwL5oxNdS3vRn/bA5jdr38c3f3tGKi58UPfx0ns9vYoLHazViHeGlL/XwKaPdrvq2Gn5wAj9citECey8NHo/X2NCoMxrh+DuGgYPW9Z1odFMCjddYT6OBvEaCX3VQxVtsw8PD+D9KGVDJviMNIn3Jsa4OqDqqSvBZK5ZmA1atSvkdahg1EBmV5CnR4t6m1e5aeHyrIHegamhUk79pkEhyvs+opLe8AHvK12jfVeBz5Iqc/4+s+B9N5djp' }
const BEAR: Relief = { x0: 22.0, y0: 54.0, step: 0.5, nx: 53, ny: 76, base: 55.0, q: 0.08, b64: 'eNrt11lTGlkYBmB+01SqZqlK1dRkj1FEcMIi0JuC0CziAsRABBNQEBTRVhEEkUVREzE4RiVxidFEEqNAaCFuSTlJpTI/Yg7OzF2a5XryVV/0zVNvn+90n3OaRvte36wGMlku+UmTIUm0TLSWeZ8jkfIMtPPhsGz08uPXLx/IkbJM1cmff339fLx7oRykPD778uXzx+zOhTLYu9zJp09nH3PkTny5dHaQOz47O81lydTTlclS0R5JHh4dHeay2dTG+myp07S396/KpLbXl0tD8Rd75NHxOUrvvlofKy3pRSJ3enIMEJnee721XIryPNtOHJ6enrzPHpyj1eXV4qh/eTuRAUlH2YNMau/15ubm83hxtLT9Np3NN+IgfY6ebxRH4ScbyXQme3iYy6T33+xsPl+Nz4eLotiTZJrMZnPku+RuYmt9Nb4w21EURRcT6Qx5kDevtzfW4ktzQd3FIigwF93aT6XTaWC2zk3EqGv9pTAaC889TiRTqeT+m5eba0+X/5gL2nVyQWHkmpiKbu8DtJt4sfZsZWn+ob9Td0daWBGeUCT2NplMvtnaeBYHQVPjpnt35Y0VhdBdl28quvg2uftyc/XpyuL8w8kxq1HfjmOFEEJ4wtMLi1tgPPGVpdijSMDTYzLotA2FEKfFFYw8XlhYWFpaXIxFpyfHh21dRv1dvNDzcRpt/slHC/l6HH04MzUxRtitXQZ9U6EobmOnLzwdjcVi89GZmXDAN0r09XSb9S2FEB9/YAtGZufm52ZnpsIBv89F9NssZn1bI1ygEW0mmy84PTObNyGARof77RbzPQ1OjVhYh6lnwBeIRKYmw6EgQG7XYJ+1MGIAZBsYcY8HgucV8HvdQ/1W0z0t/hs1QjrMjgFixD3mHZ8IBEOhoN/rGuwFSHqZEtHr9A/yyOX2ABUK5ZWbcHR1qCVXLlGhq2yN0eYcHB4ZdXvGxgOh/LC8Q06AsMorFObi5ermf6LyyuufCAQmAHJYjGqkppIq6Ve6TGPs7hsghgHzeH1+P2j6YK/lgRoVUn4eN+loM1A9DidBEK5Rt9fr9Yw47V3GdhiCqZp+iy6UtWmM5m67w+F0EkMul2uY6LOZOtrFMEq1p1ZWC1Fpa5sWsB67vdfpHCIGHHbLfX2LWISiKBUSIKhI1qoxdprN3RZbr8PRZ7eCD0olFSFUiMbgwQhaL5U1t2oNhk6TxWK1WkwG/R1c3IAgiPDbiMkRwggIwxUtGm27zgAC7xv0IAhDhEKqBrI4PKEQgiAMVzSpNdo77e16va5NhWMCJpPH5/Mokri8OgEoSIorlarWVnA1yXEpyqqmM7jc29+OYnO4gPHq+PWNUqlEVI9BEGgbKuQzqhk1zJobFKsEl8tmczhcCKuvx1Aon8oXoCifwWAwaxjXqZYJgEDxYBRDkbyp4/NRuVLO4fzOYlz5kepl0uHnCAMIQfJZ/Ca1WoWLUB6rihLRdFpcjIklchkuwhAIgiXNbWqVQoJBPNbPhVZNhUypVMhl0gYEhmFJU7NKKZNgqIBd+UPhHUSlVPyHZApwK8IgAa/2UtEtGBfXw2CyEYlEKhVjMMTn1FYWVzQh6CVXiICmoLCQz2XTK0o5wjBrapjsOvDi1XHBZNTSb5Z08Km4xWDWcjic27W1LHpVaYZGu15RxWBWVVTcvHHt2tWr3/9bvtf/pv4GlBPAIw==' }

const rock = new Part(), shade = new Part(), tan = new Part(), grass = new Part(), water = new Part(), white = new Part(), pale = fine ? new Part() : rock

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t) }
const inside = (P: Pt[], x: number, y: number) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) r = !r } return r }
/** Distance to an open line. */
const toLine = (P: Pt[], x: number, y: number) => { let m = 1e9; for (let i = 0; i + 1 < P.length; i++) { const [a, b] = P[i], [c, d] = P[i + 1], l = (c - a) ** 2 + (d - b) ** 2, t = clamp(((x - a) * (c - a) + (y - b) * (d - b)) / l); m = Math.min(m, Math.hypot(a + (c - a) * t - x, b + (d - b) * t - y)) } return m }
const table = (x: number, T: Pt[]) => { let i = 0; while (i + 2 < T.length && T[i + 1][0] < x) i++; const [a, b] = [T[i], T[i + 1]]; return a[1] + (b[1] - a[1]) * clamp((x - a[0]) / (b[0] - a[0])) }

// ------------------------------------------------------------------------------------------ the raft river
/** Water, from OSM: the upper loop, the south loop, the way down the west side, the outfall on the east. */
const RIVER: Pt[][] = [
  [[34.9, 98.2], [37.9, 96.0], [39.7, 93.4], [41.0, 90.8], [40.2, 86.2], [37.1, 88.2], [34.5, 87.5], [34.8, 89.4], [34.8, 91.9], [34.1, 94.3], [32.5, 96.0], [30.6, 98.9], [29.2, 102.0], [28.4, 105.4], [29.8, 110.3], [34.1, 115.0], [37.6, 116.8], [40.6, 117.4], [45.1, 116.7], [46.9, 115.4], [50.7, 112.6], [53.0, 105.7], [53.2, 95.9], [51.8, 90.7], [51.8, 90.2], [51.6, 88.3], [51.3, 86.4], [50.1, 86.0], [48.8, 86.1], [47.6, 86.7], [47.2, 88.8], [47.9, 91.2], [48.9, 95.4], [48.3, 103.2], [47.5, 106.9], [45.9, 109.1], [43.4, 111.1], [40.7, 112.1], [36.7, 110.6], [33.7, 108.6], [33.0, 106.0], [32.3, 104.6], [32.2, 102.7], [32.7, 101.6], [33.5, 99.8], [34.9, 98.2]],
  [[21.9, 42.7], [16.9, 44.0], [10.4, 44.3], [6.9, 41.7], [5.9, 36.1], [6.5, 34.4], [8.5, 31.7], [22.2, 31.5], [28.7, 32.9], [33.6, 37.3], [36.3, 41.9], [37.0, 46.1], [37.4, 47.5], [36.4, 49.7], [36.8, 51.6], [36.3, 53.1], [35.7, 54.4], [34.6, 55.6], [33.4, 56.5], [32.7, 57.5], [31.2, 57.2], [29.0, 56.8], [30.5, 53.4], [31.9, 51.0], [32.9, 49.5], [33.1, 47.5], [31.7, 43.9], [27.7, 41.8], [21.9, 42.7]],
  [[17.7, 63.5], [18.2, 64.6], [17.7, 66.7], [15.8, 68.2], [14.3, 71.0], [13.5, 78.9], [14.0, 83.1], [14.8, 88.4], [14.8, 93.3], [14.1, 96.6], [10.2, 100.2], [5.5, 101.5], [0.8, 103.4], [-2.3, 106.5], [-3.1, 110.1], [-3.1, 113.7], [-3.0, 116.6], [-4.0, 120.6], [-4.2, 122.6], [-6.7, 121.9], [-8.9, 120.7], [-7.9, 118.5], [-6.6, 115.6], [-7.1, 112.4], [-7.5, 109.0], [-6.9, 106.7], [-4.2, 102.6], [-1.4, 100.1], [1.2, 99.2], [4.9, 98.7], [8.7, 97.4], [10.8, 94.0], [10.9, 91.4], [9.8, 84.5], [9.3, 73.8], [11.1, 68.6], [13.2, 65.4], [15.3, 64.3], [17.7, 63.5]],
  [[47.6, 60.9], [49.4, 64.6], [50.1, 68.3], [49.1, 71.6], [48.6, 75.9], [47.3, 76.6], [46.0, 77.4], [45.6, 73.2], [46.0, 70.4], [45.6, 65.7], [44.6, 62.4], [43.2, 59.7], [42.0, 57.8], [44.2, 56.8], [46.3, 58.5], [47.6, 60.9]],
]
/** The falls over the east face, down OSM's streams: along them, half width. */
const FALLS: [Pt[], number][] = [
  [[[52.4, 77.7], [54.3, 77.4], [57.3, 77.2], [60, 75.1], [63.6, 74.2], [67.6, 74.1]], 0.8],
  [[[55.1, 86.2], [57, 85.2], [61.7, 83.7], [63.1, 83.3], [66.8, 82]], 0.9],
  [[[57.3, 77.2], [58.2, 79.1], [61.1, 81.6], [63.1, 83.3]], 0.6],
]
const river = (x: number, y: number) => RIVER.some((P) => inside(P, x, y)), fall = (x: number, y: number) => FALLS.some(([P, w]) => toLine(P, x, y) < w)

// ------------------------------------------------------------------------------------------------ the rock
const H = heights(HILL, 0), B = heights(BEAR, 0)
/** Where the bear's neck stands on the hill: south and east of this line its head hangs over open ground. */
const NECK: Pt[] = [[27.4, 70], [28.4, 62.6], [30.5, 61.7], [33, 62.2], [35.4, 64.6], [37.4, 67.4], [39.6, 71], [41.5, 74]]
const HEAD: Pt[] = [...NECK, [48, 74], [48, 50], [22, 50], [22, 70]]
/** The underside of the head by metres out from the neck. */
const CHIN: Pt[] = [[0, 52], [0.4, 58], [0.9, 63.4], [1.5, 65.6], [2.4, 66.8], [3.6, 68], [4.9, 69.4], [6.4, 70.6]]
/** The open mouth: a wedge into the front of the head. Along the muzzle, m from the back of the mouth outwards, and up. */
const MUZZLE: Pt = [-0.3, -0.954]
const mouth = (x: number, y: number, z: number) => {
  const s = (x - 30.4) * MUZZLE[0] + (y - 60.4) * MUZZLE[1], r = (x - 30.4) * MUZZLE[1] - (y - 60.4) * MUZZLE[0], mid = 70.7 + 0.2 * s
  return Math.max(-s, Math.abs(z - mid) - 0.12 - 0.14 * s, Math.abs(r) - 3)
}
/** A tapering limb of rock from a to b. */
const limb = (a: V3, b: V3, ra: number, rb: number, x: number, y: number, z: number) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)); return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - ra - (rb - ra) * t }
const hash = (i: number, j: number, k: number) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s) }
/** Slabs: which cell of a jittered pack a place is in, and how near to the seam with the next. */
function slab(x: number, y: number, z: number): [number, number] {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z)
  let a = 9, b = 9, id = 0
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) for (let r = k - 1; r <= k + 1; r++) {
    const d = Math.hypot(p + 0.15 + 0.7 * hash(p, q, r) - x, q + 0.15 + 0.7 * hash(q + 57, r, p) - y, r + 0.15 + 0.7 * hash(r + 19, p, q) - z)
    if (d < a) { b = a; a = d; id = hash(q * 1.7, p * 2.3, r * 3.1) } else if (d < b) b = d
  }
  return [b - a, id]
}
/** The bear's strata run from its hind foot up to its muzzle: along that line slabs are long, across it narrow. */
const AXIS: V3 = [-0.17, -0.55, 0.818], SIDE: V3 = [-0.954, 0.3, 0], OVER: V3 = [-0.245, -0.78, -0.575]
const dot = (a: V3, x: number, y: number, z: number) => a[0] * x + a[1] * y + a[2] * z
const isBear = (x: number, y: number) => x > 26.5 && x < 46 && y > 54 && y < 85
/** How far a slab stands out or back at a place, and how deep it lies in a seam (0 to 1). */
function cut(x: number, y: number, z: number, bear: boolean): [number, number, number] {
  const w = 0.7 * noise(x / 5 + 3, y / 5 + z / 7)
  if (bear) {
    // Over the haunch the slabs lie flat; on the neck and head they rise to the muzzle.
    const k = ease((y - 71) / 6), [s, id] = slab((dot(SIDE, x, y, z) + w) / 3, dot(OVER, x, y, z) / 2.9 + 0.3 * w, (dot(AXIS, x, y, z) * (1 - k) + (y * 0.8 + x * 0.3) * k) / 11)
    const seam = 1 - ease(s / 0.3)
    return [0.8 * seam - 0.7 * (id - 0.5), seam, id]
  }
  const [s, id] = slab((x + w) / 3.6, (y - w) / 3.6, z / 3), seam = 1 - ease(s / 0.2)
  return [0.5 * seam - 0.8 * (id - 0.5), seam, id]
}
/** Bare rock on the hill: steep ground, outcrops and all round the falls and the river's banks; the rest is planted. */
const steep = (x: number, y: number) => Math.hypot(read(HILL, H, x + 0.9, y) - read(HILL, H, x - 0.9, y), read(HILL, H, x, y + 0.9) - read(HILL, H, x, y - 0.9)) / 1.8
const isRock = (x: number, y: number) => {
  if (inside([[50, 91], [49, 70], [58, 68], [70, 70], [70, 86], [62, 91]], x, y)) return true
  if (inside([[42, 126], [39, 117], [46, 114], [52, 113], [54, 120], [49, 127]], x, y) || inside([[20, 55], [20, 45], [28, 44], [31, 49], [27, 56]], x, y) || inside([[34, 108], [35, 96], [42, 92], [47, 92], [48, 105], [42, 111]], x, y)) return true
  if (inside([[34, 97], [28, 86], [27, 60], [36, 56], [47, 57], [48, 92]], x, y)) return true
  return steep(x, y) > 1.05
}

/** The bear as a solid, 0.5 m a cell, and the distance to its skin: lidar above, the chin's line below, the jaw and the ear added. */
const V = { x0: 24, y0: 52, z0: 50, h: 0.5, nx: 52, ny: 72, nz: 52 }
const BODY = (() => {
  const { x0, y0, z0, h, nx, ny, nz } = V, N = nx * ny * nz, set = new Uint8Array(N)
  for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, o++) {
    const x = x0 + i * h, y = y0 + j * h, z = z0 + k * h, top = read(BEAR, B, x, y)
    // The lower jaw, and the ear: a fin that stands clear of the back.
    set[o] = (top > 50 && z < top && !(inside(HEAD, x, y) && z < table(toLine(NECK, x, y), CHIN))) || limb([31.2, 61, 68.3], [29.1, 55.9, 70], 1.3, 0.65, x, y, z) < 0 || limb([31.2, 62, 72], [29.8, 57.5, 73.1], 1.5, 1.25, x, y, z) < 0 || limb([31.4, 68.4, 70.4], [31, 67.8, 73.9], 1.3, 0.5, x, y, z) < 0 ? 1 : 0
  }
  /** Squared distance to the nearest cell that is `v`, one axis after another. */
  const far = (v: number) => {
    let d = Float64Array.from(set, (s) => (s === v ? 0 : 1e6))
    for (const [step, n] of [[1, nx], [nx, ny], [nx * ny, nz]]) {
      const e = new Float64Array(N)
      for (let o = 0; o < N; o++) { const c = Math.floor(o / step) % n; let m = d[o]; for (let q = Math.max(0, c - 8); q <= Math.min(n - 1, c + 8); q++) m = Math.min(m, d[o + (q - c) * step] + (q - c) ** 2); e[o] = m }
      d = e
    }
    return d.map(Math.sqrt)
  }
  const out = far(1), deep = far(0)
  let d = Float64Array.from(out, (v, i) => (v > 0 ? v - 0.5 : 0.5 - deep[i]) * h)
  for (const [step, n] of [[1, nx], [nx, ny], [nx * ny, nz]]) d = d.map((v, o) => { const c = Math.floor(o / step) % n; return c && c < n - 1 ? (d[o - step] + 2 * v + d[o + step]) / 4 : v })
  return d
})()
const bearAt = (x: number, y: number, z: number) => {
  const u = (x - V.x0) / V.h, v = (y - V.y0) / V.h, w = (z - V.z0) / V.h
  if (u < 0 || v < 0 || w < 0 || u >= V.nx - 1 || v >= V.ny - 1 || w >= V.nz - 1) return 4
  const i = Math.floor(u), j = Math.floor(v), k = Math.floor(w), a = u - i, b = v - j, c = w - k
  let s = 0
  for (const [p, f] of [[0, 1 - a], [1, a]]) for (const [q, g] of [[0, 1 - b], [1, b]]) for (const [r, e] of [[0, 1 - c], [1, c]]) s += f * g * e * BODY[i + p + (j + q) * V.nx + (k + r) * V.nx * V.ny]
  return s
}

/** The coarse mesh of the low model rounds the rocks at the foot of the falls off: they start a little higher. */
const foot = (x: number, y: number) => (!fine && inside([[58, 90], [58, 69], [72, 69], [72, 88]], x, y) && read(HILL, H, x, y) > 38 ? 0.6 : 0)
const h = fine ? 0.42 : 0.75, PAD = 1.2, x1 = HILL.x0 + (HILL.nx - 1) * HILL.step, y1 = HILL.y0 + (HILL.ny - 1) * HILL.step
const smoothMin = (a: number, b: number, k: number) => { const t = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - (t * t * k) / 4 }
/** Signed distance to ground of height field `g`, about: the drop over its slope. */
const above = (g: (x: number, y: number) => number, x: number, y: number, z: number) => {
  const v = g(x, y); if (Math.abs(z - v) > 9) return z - v
  const sx = Math.min(4, Math.abs(g(x + 0.5, y) - g(x - 0.5, y))), sy = Math.min(4, Math.abs(g(x, y + 0.5) - g(x, y - 0.5)))
  return (z - v) / Math.sqrt(1 + sx * sx + sy * sy)
}
/** The edge of the model: its outer wall stands in the ground and stays plain, with no ledges. */
const rim = (x: number, y: number) => [0, 1, 2, 3, 4, 5, 6, 7].some((k) => read(HILL, H, x + 1.3 * Math.cos((k * Math.PI) / 4), y + 1.3 * Math.sin((k * Math.PI) / 4)) < 38)
const S = sample([HILL.x0 - PAD, HILL.y0 - PAD, DATUM - 1.5, x1 + PAD, y1 + PAD, 76], h, h, (x, y, z) => {
  const out = x < HILL.x0 || x > x1 || y < HILL.y0 || y > y1
  let d = out ? 3 : above((a, b) => Math.max(read(HILL, H, a, b), 34) + foot(a, b), x, y, z)
  const hill = !out && d < 1.6 && d > -1.6
  if (hill && !rim(x, y) && !river(x, y) && !fall(x, y) && isRock(x, y)) d += cut(x, y, z, false)[0]
  if (x > BEAR.x0 && x < BEAR.x0 + 25.5 && y > BEAR.y0 && y < BEAR.y0 + 37 && z > 50) {
    // Rounding the cells takes a little off everywhere: put it back.
    let b = bearAt(x, y, z) - 0.2
    if (b < 1.6 && b > -1.6) b += cut(x, y, z, true)[0] * (y < 62 ? 0.7 : 1)
    b = Math.max(b, -mouth(x, y, z))
    d = smoothMin(d, b, 0.8)
  }
  return d
})
const weight = ([x, y, z]: V3) => (z > 57 && isBear(x, y) ? (fine ? 12 : 14) : x > 50 && y > 68 && y < 91 ? 2.5 : isRock(x, y) ? 1.2 : river(x, y) ? 1.5 : RIVER.some((P) => toLine(P, x, y) < 1) ? 1.5 : 0.35)
let mesh = simplify(dropSpecks(surfaceNets(S), fine ? 3000 : 1200), fine ? 21000 : 4600, weight)
// Under the ground: straight down to y = 0, and no underside.
mesh = { v: mesh.v.map((v, i) => (i % 3 === 2 ? Math.max(0, v - DATUM) : v)), f: mesh.f }
paint(mesh, (c, n) => {
  const [x, y] = c, z = c[2] + DATUM, bear = z > 57 && bearAt(x, y, z) < 1.4
  if (!bear && n[2] > 0.55 && river(x, y)) return water
  if (!bear && !isRock(x, y)) return grass
  // Each slab has one tone, taken a little inside it.
  const [, seam, id] = cut(x - n[0] * 0.3, y - n[1] * 0.3, z - n[2] * 0.3, bear)
  // Dark in the seams and under the overhangs, stained tan in patches, pale on top.
  if (n[2] < -0.5 || (bear && mouth(x, y, z) < 0.35)) return shade
  if (fine && seam > (bear ? 0.62 : 0.85) && n[2] < 0.8) return shade
  if (id > (bear ? 0.86 : 0.8)) return tan
  if (n[2] > 0.5 || id < 0.22) return pale
  return rock
}, fine ? 32 : 28)

// The falls: ribbons laid over the finished rock, so that they run unbroken from the river to the pool.
{
  const T: V3[][] = []; for (let t = 0; t < mesh.f.length; t += 3) { const q = [0, 1, 2].map((k): V3 => { const i = mesh.f[t + k] * 3; return [mesh.v[i], mesh.v[i + 1], mesh.v[i + 2]] }); if (q.some((p) => p[0] > 50 && p[1] > 68 && p[1] < 92)) T.push(q) }
  const top = (x: number, y: number) => { let m = 0; for (const [a, b, c] of T) { const e = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(e) < 1e-9) continue; const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / e, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / e; if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) m = Math.max(m, u * a[2] + v * b[2] + (1 - u - v) * c[2]) } return m }
  for (const [P, w] of FALLS) {
    const L: Pt[] = []
    for (let i = 0; i + 1 < P.length; i++) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), n = Math.max(1, Math.round(l / (fine ? 0.5 : 1.1))); for (let k = 0; k < n; k++) L.push([P[i][0] + ((P[i + 1][0] - P[i][0]) * k) / n, P[i][1] + ((P[i + 1][1] - P[i][1]) * k) / n]) }
    L.push(P[P.length - 1])
    const row = L.map(([x, y], i) => {
      const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (a[1] - b[1]) / l, ny = (b[0] - a[0]) / l, r = w * (0.8 + 0.4 * noise(x * 1.3, y * 1.3)), m = fine ? 4 : 2
      return Array.from({ length: m + 1 }, (_, k): V3 => { const s = r * ((2 * k) / m - 1), z = Math.max(top(x + nx * s, y + ny * s), top(x + nx * s * 0.6, y + ny * s * 0.6)); return [x + nx * s, y + ny * s, z] })
    })
    const lift = fine ? 0.12 : 0.22
    for (let i = 0; i + 1 < row.length; i++) for (let k = 0; k + 1 < row[i].length; k++) {
      const q = [row[i][k], row[i][k + 1], row[i + 1][k + 1], row[i + 1][k]].map((p): V3 => [p[0], p[1], p[2] + lift])
      if (q.every((p) => p[2] > lift + 0.3)) for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) { const u = sub(q[b], q[a]), v = sub(q[c], q[a]); if (u[0] * v[1] - u[1] * v[0] > 0) white.tri(q[a], q[b], q[c]); else white.tri(q[a], q[c], q[b]) }
    }
  }
}

const all = [rock, shade, tan, grass, water, white, ...(fine ? [pale] : [])]
for (const p of all) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
const id = 'dlr-grizzly-peak', glb = writeGlb(id, [
  { part: rock, material: finish('granite', 0xb7b0a5, 0.95) },
  { part: shade, material: finish('granite-shade', 0x918a81, 0.95) },
  { part: tan, material: finish('granite-stained', 0xbfad97, 0.95) },
  { part: grass, material: finish('grass', 0x7f9560, 0.95) },
  { part: water, material: finish('river', 0x6f9a9c, 0.6) },
  { part: white, material: finish('cascade', 0xe9ecea, 0.7) },
  ...(fine ? [{ part: pale, material: finish('granite-pale', 0xcac3b8, 0.95) }] : []),
])
const file = `models/${id}${fine ? '.detail' : ''}.glb`
await Bun.write(new URL(`../${file}`, import.meta.url), glb)
console.log(file, all.reduce((s, p) => s + p.triangles, 0), 'triangles', glb.length, 'bytes', all.map((p) => p.triangles).join(' '))
