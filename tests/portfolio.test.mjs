import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { areas, baseWorks, baseEssays, portfolioRoutes } from '../src/catalog.js'
import { lfReaderSources } from '../src/sources.js'

const projects = [...baseWorks, ...baseEssays]
const root = new URL('../', import.meta.url)
const read = (file) => readFileSync(new URL(file, root), 'utf8')

test('The navigation and index routes expose the three published sections in order', () => {
  assert.deepEqual(areas, ['Work', 'Writing', 'Info'])
  assert.deepEqual(
    portfolioRoutes.filter((route) => !route.project).map((route) => route.path),
    ['/', '/writing-samples', '/Info'],
  )
  assert.ok(portfolioRoutes.every((route) => areas.includes(route.area)))
})

test('Work lists the two exhibitions and the short film in display order', () => {
  assert.deepEqual(
    baseWorks.map((work) => work.id),
    ['voice', 'rules', 'tethered'],
  )
  assert.deepEqual(
    portfolioRoutes.filter((route) => route.area === 'Work' && route.project).map((route) => route.path),
    ['/at-the-edge-of-voice', '/rules-for-sorting', '/the-tethered'],
  )
})

test('Each section and project has a unique route and a local document', () => {
  assert.equal(new Set(portfolioRoutes.map(({ path }) => path)).size, portfolioRoutes.length)
  assert.deepEqual(new Set(portfolioRoutes.filter((r) => !r.project).map((r) => r.area)), new Set(areas))
  assert.equal(portfolioRoutes.length, areas.length + projects.length)
  for (const { id, link } of projects) {
    assert.equal(portfolioRoutes.find((r) => r.path === link)?.project, id)
    for (const suffix of ['.json', '.layout.json']) {
      const file = 'src/content/' + id + suffix
      assert.ok(JSON.parse(read(file)), file)
    }
  }
})

test('All referenced images, responsive variants, videos and fonts exist', () => {
  const paths = new Set()
  const files = readdirSync(new URL('src/', root), { recursive: true })
    .filter((file) => /\.(js|jsx|json|css)$/.test(file))
    .map((file) => 'src/' + file)
  for (const text of [JSON.stringify(projects), read('index.html'), ...files.map(read)]) {
    for (const [url] of text.matchAll(
      /\/(?:media|print|fonts)\/[\w/-]+\.(?:png|jpe?g|webp|gif|svg|json|mp4|woff2?|ttf)(?:\?[\w=&-]+)?/gi,
    )) {
      paths.add(url.split('?')[0])
      const { srcSet } = lfReaderSources(url)
      if (srcSet) for (const item of srcSet.split(', ')) paths.add(item.split(' ')[0])
    }
  }
  assert.ok(paths.size > 0)
  const missing = [...paths].filter(
    (path) => !statSync(new URL('public' + path, root), { throwIfNoEntry: false })?.size,
  )
  assert.deepEqual(missing, [])
})

test('Vertical posters use the image width for each long-edge variant', () => {
  const { srcSet } = lfReaderSources('/media/poster.png?width=850&height=1700')
  assert.equal(srcSet, '/media/512/poster.png 256w, /media/1024/poster.png 512w, /media/poster.png 850w')
})

test('Writing contains only the BA essay and its original spreads', () => {
  assert.deepEqual(baseEssays.map(({ id }) => id), ['shoes'])
  assert.deepEqual(portfolioRoutes.filter(r => r.area === 'Writing').map(r => r.path), [
    '/writing-samples', '/please-take-off-your-shoes',
  ])
  const first = baseEssays[0]
  assert.equal(first.title, 'Please take off your shoes')
  assert.equal(first.type, 'Essay / BA')
  assert.equal(first.year, '2025')
  assert.equal(first.link, '/please-take-off-your-shoes')
  const { blocks } = JSON.parse(read('src/content/shoes.layout.json'))
  assert.equal(blocks[0].text, first.title)
  assert.match(blocks[1].html, /Essay \/ BA \/ 2025/)
  assert.equal(blocks.filter((block) => block.kind === 'Image').length, 16)
  assert.ok(blocks.at(-1).text.endsWith('Open your door. Please take off your shoes. Sit.'))
  const pdf = blocks[1].html.match(/href="(\/media\/[^"]+\.pdf)"/)[1]
  assert.ok(statSync(new URL('public' + pdf, root)).size > 0)
})

test('The Tethered has a local film, bilingual script and a five-part reader', () => {
  const { openingMedia, script } = JSON.parse(read('src/content/tethered.json'))
  assert.equal(openingMedia.duration, '03:01')
  assert.equal(openingMedia.source, 'https://thetethered.szewating.com/')
  const film = readFileSync(new URL('public' + openingMedia.video, root))
  assert.ok(film.includes(Buffer.from('soun')), 'The film must include its sound track')
  assert.ok(statSync(new URL('public' + openingMedia.video, root)).size > 0)
  assert.equal(script.en.length, script.zh.length)
  assert.match(script.zh[0], /这个年轻人/)
  const { sections, blocks } = JSON.parse(read('src/content/tethered.layout.json'))
  assert.deepEqual(sections.map((section) => section.title), [
    'Film', 'Script', 'Visual direction', 'Character studies', 'Production',
  ])
  const keys = new Set(blocks.map((block) => block.key))
  function checkNode(node) {
    if (node.kind === 'item') assert.ok(keys.has(node.id), node.id)
    node.children?.forEach(checkNode)
  }
  sections.forEach(checkNode)
})
