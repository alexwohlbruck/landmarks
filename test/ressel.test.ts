import { expect, test } from 'bun:test'
import { readPublished } from '../tools/ressel'

const files = [{ name: 'ressel.mjs', bytes: 10 }, { name: 'fonts/inter-medium.ttf', bytes: 5 }]
test('the published build is read from its address', () => {
  expect(readPublished({ path: '/engines/ressel/public/r32-52ceca621/ressel.mjs', files }))
    .toEqual({ base: '/engines/ressel/public/r32-52ceca621/', build: 'r32-52ceca621', files })
})
test('an answer that could write outside its folder, or has no module, is refused', () => {
  const path = '/engines/ressel/public/r32/ressel.mjs'
  for (const bad of [null, {}, { path, files: [] }, { path, files: [files[1]] }, { path: 'https://example.com/ressel.mjs', files }, { path: '/engines/ressel/public/../ressel.mjs', files },
    ...['../x.js', '/etc/x.js', 'a/b/c.js', 'fonts/../../x.js', '..'].map(name => ({ path, files: [...files, { name, bytes: 1 }] }))])
    expect(() => readPublished(bad)).toThrow()
})
