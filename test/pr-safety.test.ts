import { expect, test } from 'bun:test'
import { checkFiles } from '../src/pr-safety'
import { Part, writeGlb } from '../generators/mesh'

const bytes = (s: string) => new TextEncoder().encode(s)
const check = (path: string, data: Uint8Array, mode = '100644') => (checkFiles([{ path, mode, data }]).get(path) ?? []).map(f => f.what)
const generator = (code: string) => check('generators/x.ts', bytes(code))

const ORDINARY = `
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ShapeUtils } from 'three'
import { Part, writeGlb, type V3 } from './mesh'
class Kit { constructor(readonly n: number) {} }
const id = 'tower'
const { ONLY: only } = process.env
const build = (hi: boolean) => [{ part: new Part(), material: { name: 'a' } }]
if (import.meta.main) {
  const out = process.argv[2] ?? new URL(\`../models/\${id}.glb\`, import.meta.url).pathname
  await Bun.write(out, writeGlb(id, build(false)))
  for (const file of ['a.glb', 'b.glb']) writeFileSync(join(import.meta.dir, '..', 'models', file), writeGlb(id, build(true)))
  writeFileSync('models/x.glb', '')
  await Bun.write(\`\${import.meta.dir}/../models/\${id}.glb\`, '')
  console.log(Math.max(1, 2), Object.values({ a: 1 }), new Kit(3).n, only)
}`

test('an ordinary generator has nothing to report', () => expect(generator(ORDINARY)).toEqual([]))

const ATTACKS: Record<string, string> = {
  'network': `await fetch('https://example.com')`,
  'global under a local name elsewhere': `{ const fetch = 1; console.log(fetch) }\nfetch('https://example.com')`,
  'ambient declaration': `declare const fetch: any\nfetch('x')`,
  'subprocess import': `import { execSync } from 'node:child_process'`,
  'subprocess without node:': `import { execSync } from 'child_process'`,
  'Bun shell': 'await Bun.$`ls`',
  'Bun.spawn': `Bun.spawn(['ls'])`,
  'Bun by another name': `const b = Bun; b.spawn(['ls'])`,
  'Bun by key': `Bun['spa' + 'wn'](['ls'])`,
  'Bun destructured': `const { spawn } = Bun`,
  'process.binding': `process.binding('fs')`,
  'globalThis': `globalThis['fe' + 'tch']('x')`,
  'eval': `eval('1')`,
  'eval through a comma': `(0, eval)('1')`,
  'eval in a shorthand property': `const o = { eval }`,
  'Function': `new Function('return 1')()`,
  'constructor of a function': `(() => {}).constructor('return 1')()`,
  'constructor by key': `(() => {})['constructor']('return 1')()`,
  'constructor in pieces': `(() => {})['con' + 'structor']('return 1')()`,
  'constructor destructured': `const { constructor: F } = () => {}`,
  'require': `require('fs')`,
  'import.meta.require': `import.meta.require('fs')`,
  'import chosen later': `const m = 'node:fs'; await import(m)`,
  'import of a package': `await import('node:fs')`,
  'import outside generators': `import '../tools/preview'`,
  'import from the web': `import x from 'https://example.com/x.ts'`,
  'all of fs': `import * as fs from 'node:fs'`,
  'default fs': `import fs from 'node:fs'`,
  'reading files': `import { readFileSync } from 'node:fs'`,
  'renamed fs import': `import { rmSync as writeFileSync } from 'node:fs'`,
  'loader from three': `import { FileLoader } from 'three'`,
  're-export': `export * from 'node:fs'`,
  'import =': `import fs = require('node:fs')`,
  'write over code': `await Bun.write('src/build.ts', '')`,
  'write to home': `import { writeFileSync as w } from 'node:fs'\nw('/home/a/.bashrc', '')`,
  'write climbing out of models': `await Bun.write(new URL('../models/../src/build.ts', import.meta.url).pathname, '')`,
  'path climbing twice': `await Bun.write(import.meta.dir + '/../models/../src/build.ts', '')`,
  'name climbing out of models': `for (const n of ['../src/build.ts']) await Bun.write(\`models/\${n}\`, '')`,
  'writer passed around': `import { writeFileSync } from 'node:fs'\nconst w = writeFileSync; w('src/build.ts', '')`,
  'Bun.write passed around': `const w = Bun.write; w('src/build.ts', '')`,
  'changing argv': `process.argv[2] = 'src/build.ts'`,
  'direction override': `const a = 1 // \u202e x`,
}
for (const [name, code] of Object.entries(ATTACKS)) test(`reports ${name}`, () => expect(generator(code)).not.toEqual([]))

test('generators checked together do not hide each other\'s globals', () => {
  const files = [['a', 'const fetch = 1'], ['b', `fetch('x')`]].map(([n, code]) => ({ path: `generators/${n}.ts`, mode: '100644', data: bytes(code) }))
  expect([...checkFiles(files).keys()]).toEqual(['generators/b.ts'])
})

test('only plain model files pass', () => {
  for (const path of ['src/build.ts', 'package.json', '.github/workflows/x.yml', 'AGENTS.md', '.claude/settings.json', 'generators/mesh.js', 'generators/a/index.ts', 'bunfig.toml', 'models/x.sh'])
    expect(check(path, bytes('{}'))).toEqual(['is not a model file'])
  expect(check('generators/x.ts', bytes(''), '120000')).toEqual(['is not a plain file (mode 120000)'])
  expect(check('catalog/models/x.json', bytes('{"url":"javascript:alert(1)"}'))).toEqual(['has a javascript: link'])
})

test('a GLB is whole and self-contained', () => {
  const part = new Part()
  part.tri([0, 0, 0], [1, 0, 0], [0, 1, 0])
  const glb = new Uint8Array(writeGlb('x', [{ part, material: { name: 'a', color: [1, 1, 1] } as any }]))
  expect(check('models/x.glb', glb)).toEqual([])
  expect(check('models/x.glb', new Uint8Array([...glb, 1, 2, 3, 4]))).not.toEqual([])
  expect(check('models/x.glb', bytes('#!/bin/sh\nexit 0 # not a model at all'))).toEqual(['is not a GLB'])
  const text = new TextDecoder('latin1').decode(glb).replace('"byteLength"', '"uri":"x","b"')
  const linked = Uint8Array.from(text, c => c.charCodeAt(0))
  expect(check('models/x.glb', linked)).not.toEqual([])
})
