import { expect, test } from 'bun:test'
import { readView, writeView } from '../web/last-view'

test('a view comes back as it was kept', () => {
  const view = { center: { lon: -73.99, lat: 40.7 }, zoom: 15.1, bearing: -25, pitch: 60 }
  expect(readView(writeView(view))).toEqual(view)
  expect(readView(writeView({ ...view, center: { ...view.center, height: 12 } }))).toEqual(view)
})

test('nothing kept, or nothing usable, is no view', () => {
  for (const text of [null, '', 'null', '{', '{}', '[]', '3', '{"lon":1,"lat":2}', '{"lon":1,"lat":95,"zoom":3,"bearing":0,"pitch":0}', '{"lon":"1","lat":2,"zoom":3,"bearing":0,"pitch":0}'])
    expect(readView(text)).toBeUndefined()
})
