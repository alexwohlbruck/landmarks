/** A line of heights drawn to fill its box: a ride's over time, or a bridge deck's along its length. */
const SVG = 'http://www.w3.org/2000/svg'
const WIDTH = 1000, HEIGHT = 100

export type ProfilePoint = { at: number; height: number }

export class ProfileChart {
  private readonly area = document.createElementNS(SVG, 'path')
  private readonly line = document.createElementNS(SVG, 'path')
  private points: ProfilePoint[] = []

  constructor(private readonly svg: SVGSVGElement) {
    svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`)
    svg.setAttribute('preserveAspectRatio', 'none')
    this.area.setAttribute('class', 'profile-area')
    this.line.setAttribute('class', 'profile-line')
    svg.replaceChildren(this.area, this.line)
  }

  /** `floor` and `top` are the heights at the bottom and top edges. */
  draw(points: ProfilePoint[], floor: number, top: number) {
    this.points = points
    const first = points[0].at, span = points.at(-1)!.at - first || 1, rise = top - floor || 1
    const d = points.map(({ at, height }, i) =>
      `${i ? 'L' : 'M'}${((at - first) / span * WIDTH).toFixed(1)} ${(HEIGHT - (height - floor) / rise * HEIGHT).toFixed(1)}`).join('')
    this.line.setAttribute('d', d)
    this.area.setAttribute('d', `${d}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`)
  }

  /** The point nearest a place across the chart, 0 to 1. */
  nearest(across: number): ProfilePoint {
    const at = this.points[0].at + across * (this.points.at(-1)!.at - this.points[0].at)
    return this.points.reduce((a, b) => Math.abs(b.at - at) < Math.abs(a.at - at) ? b : a)
  }

  get element() { return this.svg }
}
