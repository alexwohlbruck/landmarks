/**
 * Fetch Ressel, the map engine of the website, for the build and the local viewer.
 *
 * Ressel isn't a package and its files don't belong in this repository.
 * Parchment's server publishes the web build it uses itself, but only to its
 * own pages, and the engine's workers have to come from the page's own
 * address. So the site carries a copy: fetched here, kept in
 * node_modules/.cache and never committed.
 *
 * RESSEL_DIR uses a build on this computer instead, such as one being tried.
 */
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'

const SERVER = 'https://api.parchment.app'
const CACHE = join(import.meta.dir, '../node_modules/.cache/ressel')
const ENTRY = 'ressel.mjs'
/** A file name or one folder and a file name, as the server has them: nothing that leads elsewhere. */
const FILE = /^(?:[\w-]+\/)?[\w-]+(?:\.[\w-]+)+$/

type Published = { path: string; files: { name: string; bytes: number }[] }

/** What the server publishes now, checked before any of it becomes a path. */
export function readPublished(value: unknown): { build: string; base: string; files: Published['files'] } {
  const { path, files } = (value ?? {}) as Partial<Published>
  const match = typeof path === 'string' && /^(\/engines\/ressel\/public\/([\w-]+(?:\.[\w-]+)*)\/)ressel\.mjs$/.exec(path)
  if (!match || !Array.isArray(files) || !files.some(f => f.name === ENTRY) || !files.every(f => typeof f.name === 'string' && FILE.test(f.name) && f.bytes > 0))
    throw new Error('unexpected answer about the current Ressel build')
  return { base: match[1], build: match[2], files }
}

async function get(path: string): Promise<Response> {
  let error: unknown
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await Bun.sleep(1000 * 2 ** attempt)
    try {
      const response = await fetch(SERVER + path, { signal: AbortSignal.timeout(60_000) })
      if (response.ok) return response
      error = new Error(`HTTP ${response.status}`)
    } catch (err) { error = err }
  }
  throw new Error(`Ressel could not be fetched from ${SERVER}${path}: ${(error as Error).message}`)
}

/** The folder of the current build and its name, fetched once. */
export async function resselBuild(): Promise<{ build: string; dir: string }> {
  if (process.env.RESSEL_DIR) {
    const dir = resolve(process.env.RESSEL_DIR)
    if (!existsSync(join(dir, ENTRY))) throw new Error(`no ${ENTRY} in ${dir}`)
    return { build: basename(dir), dir }
  }
  const { build, base, files } = readPublished(await (await get('/engines/ressel')).json())
  const dir = join(CACHE, build)
  if (!existsSync(dir)) {
    // Whole or not at all, so that a broken download is never taken for a build.
    const part = `${dir}.${process.pid}`
    try {
      await Promise.all(files.map(async ({ name, bytes }) => {
        const body = new Uint8Array(await (await get(base + name)).arrayBuffer())
        if (body.length !== bytes) throw new Error(`Ressel's ${name} came incomplete: ${body.length} of ${bytes} bytes`)
        mkdirSync(dirname(join(part, name)), { recursive: true })
        writeFileSync(join(part, name), body)
      }))
      if (!existsSync(dir)) renameSync(part, dir)
    } finally { rmSync(part, { recursive: true, force: true }) }
    for (const old of readdirSync(CACHE)) if (old !== build && !old.startsWith(`${build}.`)) rmSync(join(CACHE, old), { recursive: true, force: true })
  }
  return { build, dir }
}

/** Where a page finds the engine, for the bundle's `define`. Each build has its own folder, so a browser never mixes two. */
export const resselDefine = (build: string) => ({ RESSEL_MODULE: JSON.stringify(`./ressel/${build}/${ENTRY}`) })
