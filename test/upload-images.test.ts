import { expect, test } from 'bun:test'
import { assetName, assetUrl } from '../tools/upload-images'

test('an uploaded image is named for its pull request, folder and file, so uploading again replaces it', () => {
  expect(assetName('pr300', '/tmp/x/sheets/sheet-1.png')).toBe('pr300-sheets-sheet-1.png')
  expect(assetName('pr300', 'review/before/sheet-1.png')).toBe('pr300-before-sheet-1.png')
  expect(assetName('batch/dallas', '/tmp/a b/scene day.png')).toBe('batch-dallas-a-b-scene-day.png')
  expect(assetUrl('pr300-sheets-sheet-1.png')).toBe('https://github.com/alexwohlbruck/landmarks/releases/download/review-images/pr300-sheets-sheet-1.png')
})
