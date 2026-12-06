import test from 'node:test'
import assert from 'node:assert/strict'
import { filterMenu } from '../src/utils/menuFilters.js'
import { isCafeOpenNow } from '../src/utils/cafeHours.js'
import { buildContactEmail } from '../src/utils/contactEmail.js'
import { menuCategories } from '../src/data/menuData.js'

test('invalid menu categories recover to the full menu', () => {
  assert.equal(filterMenu(menuCategories, 'does-not-exist').length, 4)
  assert.equal(filterMenu(menuCategories).reduce((n, c) => n + c.items.length, 0), 29)
})
test('search combines category, case-insensitive terms, and descriptions', () => {
  const result = filterMenu(menuCategories, 'coffee', '  ICED espresso ')
  assert.deepEqual(result.flatMap(c => c.items.map(i => i.name)), ['Iced Coffee'])
  assert.equal(filterMenu(menuCategories, 'desserts-bakery', 'iced espresso').length, 0)
  assert.equal(filterMenu(menuCategories, 'coffee', 'café latte')[0].items[0].name, 'Cafe Latte')
})
test('empty search restores items without mutating shared menu data', () => {
  const before = JSON.stringify(menuCategories)
  filterMenu(menuCategories, 'coffee', 'chocolate')
  assert.equal(JSON.stringify(menuCategories), before)
  assert.equal(filterMenu(menuCategories, 'coffee', '   ')[0].items.length, 8)
})
test('weekday hours use India time with exact opening and closing boundaries', () => {
  assert.equal(isCafeOpenNow(new Date('2026-12-04T02:29:00Z')), false)
  assert.equal(isCafeOpenNow(new Date('2026-12-04T02:30:00Z')), true)
  assert.equal(isCafeOpenNow(new Date('2026-12-04T16:29:00Z')), true)
  assert.equal(isCafeOpenNow(new Date('2026-12-04T16:30:00Z')), false)
})
test('weekend hours and date rollover use the café local day', () => {
  assert.equal(isCafeOpenNow(new Date('2026-12-05T03:29:00Z')), false)
  assert.equal(isCafeOpenNow(new Date('2026-12-05T03:30:00Z')), true)
  assert.equal(isCafeOpenNow(new Date('2026-12-05T17:29:00Z')), true)
  assert.equal(isCafeOpenNow(new Date('2026-12-05T17:30:00Z')), false)
  assert.equal(isCafeOpenNow(new Date('2026-12-06T20:00:00Z')), false)
})
test('contact draft preserves punctuation and encodes all user content', () => {
  const form = { name: ' Ananya & Sam ', email: 'test+note@example.com', message: ' Hello? Tea & cake\nFor two. ' }
  const uri = buildContactEmail('hello@example.com', form)
  const url = new URL(uri)
  assert.equal(url.protocol, 'mailto:')
  assert.equal(url.searchParams.get('subject'), 'A note for Slowhour from Ananya & Sam')
  assert.equal(url.searchParams.get('body'), 'Hello? Tea & cake\nFor two.\n\nFrom: Ananya & Sam\nReply to: test+note@example.com')
  assert.equal([...url.searchParams].length, 2)
})
