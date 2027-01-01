// Take one snapshot so the files we serve match the hashes in exported reviews.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { triangleCount } from '../../src/glb'
import park from './park.json'
import map from './map.json'
import trees from './trees.json'

const root = join(import.meta.dir, '../..')
const assets = new Map()
const catalog = (kind, id) => JSON.parse(readFileSync(join(root, 'catalog', kind, id + '.json'), 'utf8'))
const models = park.map((item) => {
  const id = 'walibi-' + item.k
  const landmark = catalog('landmarks', id)
  const model = catalog('models', id)
  const counts = [model.file, model.detail].map((path, level) => {
    const expected = 'models/' + id + (level ? '.detail.glb' : '.glb')
    if (path !== expected) throw Error('Expected ' + expected + ' in the catalog')
    const bytes = readFileSync(join(root, path))
    assets.set('/' + path, new Blob([bytes], { type: 'model/gltf-binary' }))
    const sha256 = new Bun.CryptoHasher('sha256').update(bytes).digest('hex')
    return { triangles: triangleCount(bytes), bytes: bytes.length, sha256 }
  })
  return { ...item, name: landmark.name, landmark, model, counts }
})

const json = (value) => new Blob([JSON.stringify(value)], { type: 'application/json' })
assets.set('/models.json', json(models))
assets.set('/context.json', json([...map, ['trees', 0, trees]]))
assets.set('/dm.woff2', Bun.file('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'))
const licenses = ['three', 'lucide', '@fontsource-variable/dm-sans'].map((pkg) =>
  readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8'))
assets.set('/third-party.txt', new Blob([licenses.join('\n\n')], { type: 'text/plain' }))
for (const file of ['index.html', 'style.css']) assets.set('/' + file, Bun.file(file))

const bundle = await Bun.build({ entrypoints: ['./viewer.js'], target: 'browser' })
if (!bundle.success) throw new AggregateError(bundle.logs)
assets.set('/viewer.js', bundle.outputs[0])

const check = process.argv.includes('--check')
const server = Bun.serve({
  hostname: '127.0.0.1',
  port: check ? 0 : Number(process.env.PORT || 4175),
  fetch(request) {
    const { pathname } = new URL(request.url)
    const asset = assets.get(pathname === '/' ? '/index.html' : pathname)
    return asset
      ? new Response(asset, { headers: { 'cache-control': 'no-store' } })
      : new Response('Not found', { status: 404 })
  },
})
if (check) {
  const child = Bun.spawn(['node', 'check.cjs', server.url.href], { stdout: 'inherit', stderr: 'inherit' })
  process.exitCode = await child.exited
  server.stop(true)
} else {
  console.log('Walibi Holland model review at ' + server.url.href)
}
