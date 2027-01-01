/**
 * Writes the artwork credits of the flagpole model from Barrelman's index of
 * flag pictures. Run it when the flags there change; never edit them by hand.
 *
 *   bun tools/flag-artwork.ts [index.json or its URL]
 *
 * Only pictures whose licence asks for a credit are listed. The others are in
 * the public domain or free for any use.
 */
import { join } from 'node:path'
import type { Artwork, CatalogModel } from '../src/catalog'
import { formatEntry } from '../src/catalog-files'

const INDEX = 'https://raw.githubusercontent.com/alexwohlbruck/barrelman/main/assets/objects/flags/index.json'
type Flag = { licence: string; author?: string; title?: string; licenceUrl?: string; page?: string; changes?: string }

/** The credits in an index, by title. Throws where one that is asked for is not whole. */
export function artworkFrom(index: Record<string, Flag>): Artwork[] {
  const asked = Object.entries(index).filter(([, flag]) => flag.author || /^CC BY/.test(flag.licence))
  return asked.map(([key, { title, author, licence, licenceUrl, page, changes }]) => {
    if (!title || !author || !licenceUrl || !page || !changes) throw new Error(`the credit of ${key} is not whole`)
    return { title, author, license: licence, licenseUrl: licenceUrl, url: page, changes }
  }).sort((a, b) => (a.title < b.title ? -1 : a.title > b.title ? 1 : 0))
}

if (import.meta.main) {
  const from = process.argv[2] ?? INDEX
  const index = await (/^https:/.test(from) ? fetch(from).then(r => { if (!r.ok) throw new Error(`${from}: HTTP ${r.status}`); return r.json() }) : Bun.file(from).json())
  const file = join(import.meta.dir, '../catalog/models/flagpole.json')
  const model: CatalogModel = await Bun.file(file).json()
  model.artwork = artworkFrom(index)
  await Bun.write(file, formatEntry(model))
  console.log(`${model.artwork.length} artwork credits in catalog/models/flagpole.json`)
}
