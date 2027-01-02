/** The bar under a moving model: play, a timeline with the height of the ride drawn on it, speed, and a camera that rides along. */
import type { ModelViewerElement } from '@google/model-viewer'
import { climbs, placeAt, type Course } from '../src/motion'
import { icon } from './icons'
import { ProfileChart } from './profile-chart'

const RATES = [1, 2, 0.25, 0.5]
const STEPS = 400
/** How far off the camera rides along, in metres. */
const NEAR = 26
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export class RidePlayer {
  private readonly chart: ProfileChart
  private readonly seek: HTMLInputElement
  private readonly playButton: HTMLButtonElement
  private readonly followButton: HTMLButtonElement
  private readonly rateButton: HTMLButtonElement
  private course?: Course
  private playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
  private rate = 1
  private following = false
  /** Where the ride was when its file was last changed, for the next one: another LOD, or its night. */
  private resume = 0
  /** What the camera looked at before it rode along. */
  private before?: { target: string; orbit: string }

  constructor(private readonly root: HTMLElement, private readonly viewer: ModelViewerElement) {
    this.chart = new ProfileChart(this.$('.player-profile'))
    this.seek = this.$('.player-seek')
    this.playButton = this.$('.player-play')
    this.followButton = this.$('.player-follow')
    this.rateButton = this.$('.player-rate')
    this.playButton.addEventListener('click', () => this.toggle())
    this.rateButton.addEventListener('click', () => {
      this.rate = RATES[(RATES.indexOf(this.rate) + 1) % RATES.length]
      this.apply()
    })
    this.followButton.addEventListener('click', () => this.follow(!this.following))
    this.seek.addEventListener('input', () => {
      this.playing = false
      this.viewer.currentTime = Number(this.seek.value) / 1000 * this.viewer.duration
      this.apply()
      this.update()
    })
    const tick = () => {
      requestAnimationFrame(tick)
      if (this.playing && !root.hidden && !viewer.hidden) this.update()
    }
    requestAnimationFrame(tick)
  }

  private $<T extends Element>(selector: string): T { return this.root.querySelector<T>(selector)! }

  /** A model's ride, or none. `time` and `follow` come from a shared link. */
  open(animated: boolean, course: Course | undefined, { time, follow = false }: { time?: number; follow?: boolean } = {}) {
    this.root.hidden = !animated
    this.following = false
    this.before = undefined
    this.course = course
    this.resume = time ?? 0
    if (time !== undefined) this.playing = false
    this.wantsFollow = follow && !!course
    this.followButton.hidden = !course
    const chart = course && climbs(course)
    this.root.classList.toggle('has-profile', !!chart)
    this.$('.player-peak').textContent = chart ? `${course.high.toFixed(course.high < 10 ? 1 : 0)} m` : ''
    if (chart) {
      const last = course.times.at(-1)!
      const points = Array.from({ length: STEPS + 1 }, (_, i) => ({ at: i / STEPS * last, height: placeAt(course, i / STEPS * last)[1] }))
      this.chart.draw(points, Math.min(0, course.low), course.high * 1.06)
    }
  }
  private wantsFollow = false

  /** The course in the file about to be drawn: on its terrain it stands higher than alone. */
  setCourse(course: Course | undefined) { if (this.course) this.course = course ?? this.course }

  /** Before the viewer's file changes, which starts its clock again. */
  hold() { if (!this.root.hidden && this.viewer.loaded && this.viewer.duration) this.resume = this.viewer.currentTime }

  /** The viewer has loaded a file. */
  loaded() {
    if (this.root.hidden) return
    this.viewer.play()
    this.viewer.currentTime = this.resume
    this.apply()
    if (this.wantsFollow) { this.wantsFollow = false; this.follow(true) }
    this.update()
  }

  toggle() {
    this.playing = !this.playing
    this.apply()
  }

  get time() { return this.root.hidden ? undefined : this.viewer.currentTime }
  get rides() { return this.following }

  /** Ride along, or go back to where the camera was. `restore` is false when the camera has just been put elsewhere. */
  follow(on: boolean, restore = true) {
    if (on === this.following || (on && !this.course)) return
    this.following = on
    if (on) {
      const { theta, phi } = this.viewer.getCameraOrbit()
      this.before = { target: this.viewer.getCameraTarget().toString(), orbit: this.viewer.getCameraOrbit().toString() }
      this.viewer.cameraOrbit = `${theta}rad ${phi}rad ${NEAR}m`
    } else if (restore && this.before) {
      this.viewer.cameraTarget = this.before.target
      this.viewer.cameraOrbit = this.before.orbit
    }
    this.apply()
    this.update()
  }

  private apply() {
    this.viewer.timeScale = this.rate
    if (this.viewer.loaded) { if (this.playing) this.viewer.play(); else this.viewer.pause() }
    this.playButton.replaceChildren(icon(this.playing ? 'pause' : 'play'))
    this.playButton.setAttribute('aria-label', this.playing ? 'Pause' : 'Play')
    this.playButton.title = this.playing ? 'Pause (Space)' : 'Play (Space)'
    this.rateButton.textContent = `${this.rate}×`
    this.followButton.setAttribute('aria-pressed', String(this.following))
  }

  private update() {
    const { duration } = this.viewer
    if (!this.viewer.loaded || !duration) return
    const time = this.viewer.currentTime % duration, across = time / duration
    this.seek.value = String(across * 1000)
    this.root.style.setProperty('--across', String(across))
    this.$('.player-time').textContent = `${clock(time)} / ${clock(duration)}`
    if (!this.course) return
    const [x, y, z] = placeAt(this.course, time)
    // The seek bar is read out as what it shows.
    this.seek.setAttribute('aria-valuetext', `${clock(time)} of ${clock(duration)}`)
    if (!this.following) return
    this.viewer.cameraTarget = `${x}m ${y}m ${z}m`
    this.viewer.jumpCameraToGoal()
  }
}
