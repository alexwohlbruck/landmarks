/**
 * Puts review images (contact sheets, scenes) on GitHub for a pull request
 * description, without committing them: they go up as assets of the
 * `review-images` prerelease, and Markdown that shows them is printed.
 *
 *   bun run upload-images [--pr <n>] <png ...>
 *
 * `bun run sheet --upload` does this for the sheets it draws. Each asset is
 * named for the pull request (found with `gh`, or given by --pr; the branch
 * before there is one), the image's folder and its file name, so uploading
 * again replaces it and a description that links it shows the newest one.
 * Uploading needs write access to the repository; from a fork, drag the
 * images into the description instead.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'

export const REPO = 'alexwohlbruck/landmarks'
export const RELEASE = 'review-images'
const ROOT = join(import.meta.dir, '..')

const run = (cmd: string, args: string[]) =>
  execFileSync(cmd, args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim()

/** The current branch's pull request, if gh can find one. */
export function currentPull(): number | undefined {
  try {
    return Number(run('gh', ['pr', 'view', '--json', 'number', '--jq', '.number'])) || undefined
  } catch {
    return undefined
  }
}

const safe = (text: string) => text.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '')

/** The asset name for an image: its pull request (or branch), folder and file. */
export const assetName = (owner: string, file: string) =>
  [owner, basename(dirname(resolve(file))), basename(file)].map(safe).filter(Boolean).join('-')

export const assetUrl = (name: string) => `https://github.com/${REPO}/releases/download/${RELEASE}/${encodeURIComponent(name)}`

/** Uploads the images, replacing any of the same name, and returns Markdown that shows them. */
export function uploadImages(files: string[], pr = currentPull()): string {
  const missing = files.filter((f) => !existsSync(f))
  if (missing.length) throw new Error(`no such image: ${missing.join(', ')}`)
  const owner = pr ? `pr${pr}` : run('git', ['rev-parse', '--abbrev-ref', 'HEAD'])
  try {
    run('gh', ['release', 'view', RELEASE, '--repo', REPO, '--json', 'name'])
  } catch {
    run('gh', ['release', 'create', RELEASE, '--repo', REPO, '--prerelease', '--title', 'Review images', '--notes',
      'Contact sheets for pull requests, uploaded by `bun run sheet --upload`. Not a release; they live here so the repo stays free of images.'])
  }
  // gh names an asset after its file, so upload renamed copies.
  const dir = mkdtempSync(join(tmpdir(), 'review-images-'))
  try {
    const named = files.map((f) => {
      const copy = join(dir, assetName(owner, f))
      copyFileSync(f, copy)
      return copy
    })
    if (new Set(named).size < named.length) throw new Error('two images would get the same name; give them different file names or folders')
    try {
      run('gh', ['release', 'upload', RELEASE, '--repo', REPO, '--clobber', ...named])
    } catch (e) {
      const why = (e as { stderr?: Buffer }).stderr?.toString().trim() ?? String(e)
      throw new Error(`upload failed (it needs write access to ${REPO}; from a fork, drag the images into the description):\n${why}`)
    }
    if (!pr) console.error(`no pull request yet, so the images are named for the branch (${owner}); upload again once it is open`)
    return named.map((n) => `![${basename(files[named.indexOf(n)], '.png')}](${assetUrl(basename(n))})`).join('\n')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  const at = args.indexOf('--pr')
  const prArg = at < 0 ? undefined : args.splice(at, 2)[1]
  if ((prArg !== undefined && !/^[1-9]\d*$/.test(prArg)) || !args.length || args.some((a) => a.startsWith('-'))) {
    console.error('usage: bun run upload-images [--pr <n>] <png ...>')
    process.exit(1)
  }
  try {
    console.log(uploadImages(args, prArg ? Number(prArg) : undefined))
  } catch (e) {
    console.error((e as Error).message)
    process.exit(1)
  }
}
