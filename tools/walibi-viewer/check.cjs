// Run through bun run check. The server uses an ephemeral port and an isolated browser.
const assert = require('node:assert/strict')
const base = process.argv[2]
const { chromium } = require('playwright-core')
;(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome-stable',
    chromiumSandbox: true,
    args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'],
  })
  try {
    const p = await b.newPage({ viewport: { width: 1380, height: 850 }, reducedMotion: 'reduce' })
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(e)
    })
    p.on('console', (e) => {
      if (e.type() === 'error' || e.type() === 'warning') console.log(e.text().slice(0, 320))
    })
    await p.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      if (url.origin === new URL(base).origin) return route.continue()
      // Verify the opt-in thumbnails without depending on the public host.
      assert.equal(url.host, 'walibi-holland-model-review.zippycow2048.chatgpt.site')
      assert.match(url.pathname, /^\/photos\/[a-z]+\d*\.jpg$/)
      return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"/>' })
    })
    await p.goto(base)
    await p.waitForFunction(() => document.querySelector('#loading').hidden)
    const catalog = await (await p.request.get(base + 'models.json')).json()
    assert.equal(catalog.length, 16)
    const original = catalog.find((a) => a.k === 'thrill').model
    await p.click('#inspect')
    assert.equal(new URL(p.url()).hash, '#thrill/inspect')
    await p.click('#home')
    assert.equal(new URL(p.url()).hash, '#thrill')
    await p.click('#follow')
    await p.locator('#seek').evaluate((r) => {
      r.value = '540'
      r.dispatchEvent(new Event('input'))
    })
    await p.click('#follow')
    await p.click('#night')
    await p.click('#isolate')
    await p.click('#low')
    assert.equal(await p.locator('#player').isVisible(), false)
    await p.click('#detail')
    await p.click('#play')
    await p.waitForTimeout(500)
    await p.click('#play')
    await p.click('#sources')
    assert.equal(await p.locator('.ref img').count(), 0)
    await p.click('#photos')
    await p.waitForFunction(() => document.querySelector('.ref img')?.naturalWidth > 0)
    await p.click('#review')
    await p.fill('#notes', 'Test a revision')
    await p.fill('#author', 'Test reviewer')
    await p.selectOption('#status', { label: 'Approved' })
    await p.reload()
    await p.waitForFunction(() => document.querySelector('#loading').hidden)
    await p.click('#review')
    assert.equal(await p.inputValue('#notes'), 'Test a revision')
    assert.equal(await p.inputValue('#status'), 'Approved')
    await p.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem('walibi-review-1'))
      saved.drako = { status: 'Approved', revision: 'previous-geometry', text: 'Keep these notes' }
      localStorage.setItem('walibi-review-1', JSON.stringify(saved))
    })
    await p.goto(base + 'index.html#walibi-review.json')
    await p.waitForSelector('#download')
    assert.match(await p.innerText('#dialogText'), /1 of 12 rides approved/)
    assert.match(await p.innerText('#dialogText'), /Please review Drako again/)
    const file = p.waitForEvent('download')
    await p.click('#download')
    const download = await file
    assert.equal(download.suggestedFilename(), 'walibi-review.json')
    const obj = JSON.parse(require('fs').readFileSync(await download.path()))
    assert.equal(obj.credit.name, 'Test reviewer')
    assert.equal(obj.models[1].notes, 'Test a revision')
    const drako = obj.models.find((m) => m.id === 'walibi-drako')
    assert.equal(drako.status, 'Draft')
    assert.equal(drako.notes, 'Keep these notes')
    await p.goto(base + 'index.html#thrill')
    await p.click('#review')
    assert.equal(obj.models.length, 16)
    assert.equal(obj.models[1].model.credits[0].name, 'Test reviewer')
    assert.deepEqual(obj.models[0].model, catalog[0].model)
    assert.equal(obj.models[1].model.author, original.author)
    assert.deepEqual(obj.models[1].model.credits.slice(1), original.credits)
    await p.selectOption('#status', { label: 'Changes requested' })
    await p.click('#export')
    const file2 = p.waitForEvent('download')
    await p.click('#download')
    const revised = JSON.parse(require('fs').readFileSync(await (await file2).path()))
    assert.deepEqual(revised.models[1].model, original)
    await p.goto(base + 'index.html#condor/inspect')
    await p.waitForFunction(() => document.querySelector('#loading').hidden)
    assert.equal(await p.locator('h1').innerText(), 'Condor')
    assert.equal(await p.getAttribute('#isolate', 'aria-pressed'), 'true')
    for (const [id, view] of [
      ['thrill', 'stall'],
      ['thrill', 'cutback'],
      ['thrill', 'barrel'],
      ['condor', 'immelmann'],
      ['speed', 'repaint'],
      ['thrill', 'corkscrew'],
      ['xpress', 'inspect'],
      ['xpress', 'corkscrew'],
      ['goliath', 'inspect'],
      ['goliath', 'turn'],
      ['lost', 'hairpin'],
      ['drako', 'inspect'],
      ['drako', 'turn'],
    ]) {
      await p.click('#list')
      await p.click('#menu [data-id="' + id + '"]')
      await p.click(view === 'inspect' ? '#inspect' : '[data-element="' + view + '"]')
      assert.equal(new URL(p.url()).hash, '#' + id + '/' + view)
      assert.equal(await p.getAttribute('#isolate', 'aria-pressed'), 'true')
      await p.click('#home')
      assert.equal(new URL(p.url()).hash, '#' + id)
    }
    await p.click('#list')
    await p.click('#menu [data-id="untamed"]')
    await p.click('#inspect')
    await p.click('#sources')
    await p.click('#photos')
    const photos = p.locator('.ref img')
    assert.equal(await photos.count(), 6)
    for (const img of await photos.all()) {
      await img.scrollIntoViewIfNeeded()
      await img.evaluate((el) => el.decode())
    }
    for (const id of ['condor', 'lost', 'goliath', 'wheel', 'river']) {
      await p.click('#list')
      await p.click('#menu [data-id="' + id + '"]')
      await p.click('#details')
      assert.equal(await p.locator('#player').isVisible(), true)
      if (id === 'wheel' || id === 'river') {
        await p.click('#inspect')
        await p.click('#follow')
        await p.locator('#seek').evaluate((r) => {
          r.value = '442'
          r.dispatchEvent(new Event('input'))
        })
        await p.waitForFunction(() => document.querySelector('#time').value.includes('/'))
        await p.click('#follow')
        await p.click('#low')
        assert.equal(await p.locator('#player').isVisible(), false)
        await p.click('#detail')
        await p.click('#sources')
        const images = p.locator('.ref img')
        assert.equal(await images.count(), id === 'wheel' ? 3 : 6)
        for (const img of await images.all()) {
          await img.scrollIntoViewIfNeeded()
          await img.evaluate((el) => el.decode())
        }
      } else {
        await p.click('#trackView')
        assert.equal(new URL(p.url()).hash, '#' + id + '/track')
      }
    }
    assert.deepEqual(errors, [])
    await p.setViewportSize({ width: 390, height: 844 })
    await p.click('#list')
    await p.click('#menu [data-id="gate"]')
    await p.click('#review')
    await p.fill('#notes', 'Phone')
    await p.click('#review')
    await p.click('#list')
    await p.click('#menu [data-id="main"]')
    await p.click('#details')
    for (const [id, view] of [
      ['drako', 'turn'],
      ['goliath', 'turn'],
      ['thrill', 'stall'],
      ['thrill', 'cutback'],
      ['condor', 'immelmann'],
      ['speed', 'repaint'],
    ]) {
      await p.goto(base + 'index.html#' + id + '/' + view)
      await p.waitForFunction((view) => document.querySelector('[data-element="' + view + '"]'), view)
      assert.equal(await p.getAttribute('#isolate', 'aria-pressed'), 'true')
      assert.equal(await p.getAttribute('#play', 'aria-label'), 'Play')
    }
    await p.goto(base + 'index.html#walibi-review.json')
    await p.waitForSelector('#download')
    assert.match(await p.innerText('#dialogText'), /Test reviewer/)
    assert.deepEqual(errors, [])
    console.log('Follow, playback, lighting, isolation, low LOD, photos, reload, review export and phone passed.')
  } finally {
    await b.close()
  }
})()
