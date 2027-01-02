/**
 * Ressel, the map engine, which isn't a package: the build fetches its files
 * (tools/ressel.ts) and publishes them beside the page. Only the part of its
 * module this site uses is declared here.
 */
export type Position = { lon: number; lat: number; height?: number }
export type Screen = { x: number; y: number }
export type Insets = { top?: number; right?: number; bottom?: number; left?: number }
export type CameraState = { center: Position; zoom: number; bearing: number; pitch: number }
type Bounds = { west: number; south: number; east: number; north: number }
type FrameOptions = { seconds?: number; margin?: number | Insets; maxZoom?: number; bearing?: number; pitch?: number }

export interface Look {
  theme?: string
  dark?: boolean
  /** Null is the fixed light the theme is drawn for, whatever the hour. */
  light?: null
  seasons?: false
  show?: { names?: Record<string, boolean> }
}
export interface MapRequest { url: string; headers?: Record<string, string>; signal: AbortSignal; priority?: 'high' | 'low'; fresh?: boolean }
export interface Credit { name: string; url?: string }
export interface OverlayEvent { hit: { key: string; at: Position; properties?: Record<string, unknown> }; stop(): void }
export interface Overlay {
  set(data: { type: 'FeatureCollection'; features: object[] }): void
  setLook(look: object): void
  group(key: string): { splitsAt: number } | undefined
  on(name: 'tap' | 'enter' | 'leave', run: (event: OverlayEvent) => void): () => void
}
interface Events {
  settled: object
  camera: { camera: CameraState }
  tap: { screen: Screen; at?: Position }
  credits: { credits: Credit[] }
  status: { loading: number; failing: number }
  error: { error: Error; source?: string; status?: number }
}
export interface ResselMap {
  readonly camera: {
    readonly state: CameraState
    jump(to: Partial<CameraState>): void
    fly(to: Partial<CameraState>, options?: { seconds?: number }): Promise<boolean>
    step(by: { zoom?: number }): Promise<boolean>
    ease(to: Partial<CameraState>, options?: { seconds?: number }): Promise<boolean>
    show(what: Position | Bounds, options?: FrameOptions): Promise<boolean>
    setCovered(insets: Insets): void
    setLimits(limits: { maxPitch?: number; maxZoom?: number }): void
  }
  readonly settled: boolean
  /** What the last frame was made of. */
  readonly stats?: { tiles: number }
  on<K extends keyof Events>(name: K, run: (event: Events[K]) => void): () => void
  setLook(look: Look): Promise<void>
  overlay(name: string, look?: object): Overlay
  project(at: Position): Screen | undefined
  /** Metres of the ground above sea level; undefined until the terrain there has loaded. */
  height(at: Position): number | undefined
  credits(): Credit[]
  destroy(): void
}
export interface OpenOptions {
  fetch(request: MapRequest): Promise<Response>
  tiles: string
  camera: CameraState
  look: Look
  language: string[]
  pins: boolean
}
interface ResselModule { Ressel: { open(canvas: HTMLCanvasElement, options: OpenOptions): Promise<ResselMap> } }

/** Parchment's server, which passes Barrelman's tiles on to any site without a key. */
export const TILES = 'https://api.parchment.app/proxy/barrelman'

/** The engine's module beside the page, filled in when the page is bundled (see tools/ressel.ts). */
declare const RESSEL_MODULE: string

let loaded: Promise<ResselModule> | undefined
/** Load the engine once. A failed download is asked for again next time. */
export function loadRessel(): Promise<ResselModule> {
  const url = new URL(RESSEL_MODULE, document.baseURI).href
  return loaded ??= (import(url) as Promise<ResselModule>).catch(error => { loaded = undefined; throw error })
}
