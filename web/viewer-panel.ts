/** What the viewer says about a model. Every type has the same panel; its figures and its makers are the ones that matter for that type. */
import type { CatalogLandmark, Credit, ModelType, Reference } from '../src/catalog'
import type { Course } from '../src/motion'
import type { ModelSize } from '../src/model-size'
import type { Roadways } from '../src/roadways'
import { SPECS, specText, type SpecKey } from '../src/specs'
import { renderCredit } from './credits'
import { icon } from './icons'
import { ProfileChart, type ProfilePoint } from './profile-chart'
import { commonsThumb, type ModelEntry } from './viewer-source'

export type Figure = { label: string; value: string; note?: string }
export type Subject = { type?: ModelType; size: ModelSize; course?: Course; entry?: ModelEntry; roadway?: Roadways }

const metres = (v: number) => `${v.toLocaleString(undefined, { maximumFractionDigits: v < 100 ? 1 : 0 })} m`
const TITLES: Partial<Record<ModelType, string>> = {
  coaster: 'Roller coaster', ride: 'Ride', bridge: 'Bridge', building: 'Building', tower: 'Tower', stadium: 'Stadium', monument: 'Monument',
  sculpture: 'Sculpture', fountain: 'Fountain', infrastructure: 'Infrastructure', landscape: 'Landscape', landmark: 'Landmark',
}
export const typeTitle = (type?: ModelType) => (type && TITLES[type]) ?? 'Model'

/** Who made the real thing, by the job their role names before it says of what; everyone else made the model. */
const JOB = /\b(manufacturer|maker|builder|designer|architect|engineer|sculptor|artist)s?\b/gi
/** A role that says no more than the job does beside the thing itself. */
const PLAIN = /^(?:ride )?\w+(?: of the (?:building|house|church|tower|bridge|stadium|statue|ride|roller coaster))?$/i
export function makers(credits: Credit[]): { label: string; credit: Credit; note?: string }[] {
  return credits.flatMap(credit => {
    const role = credit.kind === 'ai' ? '' : credit.role ?? ''
    const word = [...role.split(/ of |[,(]/)[0].matchAll(JOB)].at(-1)?.[1]
    return word ? [{ label: word[0].toUpperCase() + word.slice(1).toLowerCase(), credit, ...(PLAIN.test(role) ? {} : { note: role }) }] : []
  })
}

/** The three figures at the top of the panel: published where known, or else measured on the model. */
export function headline({ type, size, course, entry, roadway }: Subject): Figure[] {
  const specs = entry?.specs ?? {}
  const spec = (key: SpecKey): Figure | undefined => specs[key] === undefined ? undefined : { label: SPECS[key].label, value: specText(key, specs[key]!) }
  const height = spec('height') ?? { label: 'Height', value: metres(size.height) }
  const length = { label: 'Length', value: metres(size.length) }, width = { label: 'Width', value: metres(size.width) }
  const fill = (...figures: (Figure | undefined)[]) => figures.filter(f => f !== undefined).slice(0, 3)
  switch (type) {
    case 'coaster': return fill(height, spec('length') ?? (course && { label: 'Per ride', value: metres(course.length) }), spec('speed'), length)
    case 'ride': return fill(height, spec('length'), spec('speed'), spec('cabins'), length, width)
    case 'bridge': {
      const deck = roadway && deckProfile(roadway)
      return fill(spec('length') ?? length, spec('span'), deck && { label: 'Steepest grade', value: `${(deck.steepest * 100).toFixed(1)}%` }, height, width)
    }
    case 'stadium': return fill(spec('capacity'), height, length, width)
    default: return fill(height, length, width)
  }
}

/** The rest of a model's figures, and how the model's own compare with the published ones. */
export function figures(subject: Subject): Figure[] {
  const { type, size, course, entry } = subject, specs = entry?.specs ?? {}, rows: Figure[] = []
  const above = headline(subject).map(f => f.label)
  const moving = type === 'coaster' || type === 'ride'
  for (const key of Object.keys(SPECS) as SpecKey[]) {
    const value = specs[key]
    if (value === undefined) continue
    const own = key === 'height' ? (moving && course ? course.high : size.height) : key === 'length' ? (moving ? course?.length : size.length) : undefined
    rows.push({ label: SPECS[key].label, value: specText(key, value), ...(own ? { note: `${metres(own)} in the model` } : {}) })
  }
  if (moving && course && specs.length === undefined && course.length > 5) rows.push({ label: 'Distance per ride', value: metres(course.length), note: 'in the model' })
  // Published figures have taken the tiles the model's own size has otherwise.
  if (!above.includes('Width')) rows.push({ label: 'Footprint', value: `${metres(size.length)} × ${metres(size.width)}`, note: 'in the model' })
  // The tiles say these already, unless there is something to compare.
  return rows.filter(row => row.note || !above.includes(row.label))
}

/** The longest surveyed road of a bridge, or path or track when it has no road: height along it, in metres. */
export function deckProfile({ roadways }: Roadways): { points: ProfilePoint[]; kind: string; steepest: number } | undefined {
  const along = roadways.filter(r => r.line.length > 1).map(({ kind, line }) => {
    const [lng0, lat0] = line[0], across = Math.cos(lat0 * Math.PI / 180) * 111320
    let at = 0, steepest = 0, [px, pz] = [0, 0]
    const points = line.map(([lng, lat, height], i) => {
      const x = (lng - lng0) * across, z = (lat - lat0) * 110574, step = Math.hypot(x - px, z - pz)
      if (i && step > 1) steepest = Math.max(steepest, Math.abs(height - line[i - 1][2]) / step)
      at += i ? step : 0;
      [px, pz] = [x, z]
      return { at, height }
    })
    return { points, kind, steepest }
  })
  const roads = along.filter(r => r.kind === 'road'), from = roads.length ? roads : along
  return from.reduce<(typeof along)[number] | undefined>((a, b) => !a || b.points.at(-1)!.at > a.points.at(-1)!.at ? b : a, undefined)
}

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', ...children: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tag)
  element.className = className
  element.append(...children)
  return element
}
const anchor = (href: string, ...children: (Node | string)[]) => {
  const a = make('a', '', ...children)
  a.href = href
  a.target = '_blank'
  a.rel = 'noreferrer'
  return a
}
const block = (title: string, ...children: (Node | string)[]) => make('section', 'block', make('h2', '', title), ...children)
type Row = [label: string, ...value: (Node | string)[]]
const table = (rows: Row[]) => make('dl', 'kv', ...rows.flatMap(([label, ...value]) => [make('dt', '', label), make('dd', '', ...value)]))
const noted = ({ value, note }: Figure) => note ? [value, make('small', 'kv-note', note)] : [value]

export const statTiles = (items: Figure[]) => items.map(({ label, value }) => make('div', '', make('dt', '', label), make('dd', '', value)))

/** The makers and figures of the real thing. */
export function aboutBlock(subject: Subject): HTMLElement | undefined {
  const people = makers(subject.entry?.credits ?? []).map(({ label, credit, note }): Row =>
    [label, credit.url ? anchor(credit.url, credit.name) : credit.name, ...(note ? [make('small', 'kv-note', note)] : [])])
  const rows = [...people, ...figures(subject).map((f): Row => [f.label, ...noted(f)])]
  return rows.length ? block(typeTitle(subject.type), table(rows)) : undefined
}

/** A bridge's deck, from the survey the map draws its road with. */
export function deckBlock(roadway: Roadways): HTMLElement | undefined {
  const deck = deckProfile(roadway)
  if (!deck) return undefined
  const heights = deck.points.map(p => p.height), low = Math.min(...heights), high = Math.max(...heights), end = deck.points.at(-1)!.at
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', `The ${deck.kind} runs between ${metres(low)} and ${metres(high)} over ${metres(end)}`)
  const chart = new ProfileChart(svg)
  // A level deck should look level: at least 10 m from edge to edge.
  const room = Math.max(10 - (high - low), (high - low) * 0.15) / 2
  chart.draw(deck.points, low - room, high + room)
  const rest = `${metres(low)} to ${metres(high)} above sea level (${roadway.datum})`
  const reading = make('p', 'fine', rest), cursor = make('span', 'deck-cursor')
  const box = make('div', 'deck-chart', svg, cursor)
  box.addEventListener('pointermove', event => {
    const { left, width } = box.getBoundingClientRect(), across = Math.min(1, Math.max(0, (event.clientX - left) / width))
    const { at, height } = chart.nearest(across)
    box.style.setProperty('--across', String(at / end))
    reading.textContent = `${metres(height)} up, ${metres(at)} along`
  })
  box.addEventListener('pointerleave', () => { box.style.removeProperty('--across'); reading.textContent = rest })
  const count = roadway.roadways.length
  return block(deck.kind === 'rail' ? 'Track height' : deck.kind === 'path' ? 'Path height' : 'Road height', box, reading,
    ...(count > 1 ? [make('p', 'fine', `The longest of ${count} surveyed roads, paths and tracks.`)] : []))
}

/** The photos a model was built from, to hold it against, then its other sources. */
export function sourceBlocks(references: Reference[]): { photos?: HTMLElement; sources?: HTMLElement } {
  const photos = references.flatMap(r => { const thumb = commonsThumb(r.url); return thumb ? [{ ...r, thumb }] : [] })
  const others = references.filter(r => !commonsThumb(r.url))
  const credit = (r: Reference) => [r.author, r.license].filter(Boolean).join(' · ')
  const out: { photos?: HTMLElement; sources?: HTMLElement } = {}
  if (photos.length) out.photos = block('Photos', make('div', 'photo-grid', ...photos.map(r => {
    const image = make('img')
    Object.assign(image, { src: r.thumb, alt: r.title, loading: 'lazy', referrerPolicy: 'no-referrer' })
    const figure = anchor(r.url, image, make('small', '', credit(r)))
    figure.title = r.title
    image.addEventListener('error', () => image.replaceWith(make('span', 'photo-missing', r.title)))
    return figure
  })))
  if (others.length) out.sources = block('Sources', make('ul', 'link-list', ...others.map(r =>
    make('li', '', anchor(r.url, r.title), ...(credit(r) ? [make('small', 'kv-note', credit(r))] : [])))))
  return out
}

/** Who made the model, and its licence. */
export function modelBlock(entry: ModelEntry): HTMLElement | undefined {
  const made = new Set(makers(entry.credits).map(m => m.credit)), credits = entry.credits.filter(c => !made.has(c))
  if (!credits.length) return undefined
  return block('Model by', make('ul', 'credits-list', ...credits.map(c => renderCredit(c, path => new URL(path, document.baseURI).href))),
    make('p', 'fine', [entry.license ?? 'CC0-1.0', entry.attribution].filter(Boolean).join('. ')))
}

export type FileRow = { lod: string; triangles: number; bytes: number; name: string; href: string; shown: boolean }
export function fileBlock(files: FileRow[]): HTMLElement {
  return block('Files', make('div', 'file-list', ...files.map(f => {
    const row = anchor(f.href, make('span', '', f.lod), make('small', '', `${f.triangles.toLocaleString()} triangles · ${Math.round(f.bytes / 1024).toLocaleString()} KB`), icon('download'))
    row.removeAttribute('target')
    row.download = f.name
    row.classList.toggle('active', f.shown)
    row.title = `Download ${f.name}`
    return row
  })))
}

/** Where a model stands. `floor` is filled in once its terrain has loaded. */
export function placeBlock(l: CatalogLandmark): { element: HTMLElement; floor: HTMLElement } {
  const floor = make('span', '', 'Loading…'), refs = l.replaces ?? []
  const rows: Row[] = [
    ['Coordinates', anchor(`https://www.openstreetmap.org/?mlat=${l.lat}&mlon=${l.lng}#map=18/${l.lat}/${l.lng}`, `${l.lat.toFixed(5)}, ${l.lng.toFixed(5)}`)],
    ['Bearing', `${l.bearing ?? 0}°`], ...(l.scale && l.scale !== 1 ? [['Scale', String(l.scale)] as Row] : []), ['Floor (y = 0)', floor],
  ]
  const replaced = refs.length ? [make('details', 'disclosure', make('summary', '', `Replaces ${refs.length} OSM ${refs.length === 1 ? 'feature' : 'features'}`),
    make('ul', 'osm-list', ...refs.map(ref => make('li', '', anchor(`https://www.openstreetmap.org/${ref}`, ref)))))] : []
  return { element: block('Placement', table(rows), ...replaced), floor }
}
