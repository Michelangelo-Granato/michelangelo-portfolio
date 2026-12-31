import assert from 'node:assert/strict'
import test from 'node:test'

import { labelWidth, leftPadding, startLabelX } from '../app/lib/trace-layout.ts'

test('left padding grows with the longest axis label', () => {
  assert.equal(leftPadding(['0%', '50%']), 34)
  for (const label of ['100%', '300 GB', '976.6 KB/s', '1,023.9 MB/s']) {
    assert.ok(leftPadding(['0', label]) >= labelWidth(label), label)
  }
})

test('the start time only leaves the plot edge when the two times would collide', () => {
  const [start, end] = ['Dec 24, 2:30 PM', 'Dec 31, 2:30 PM']
  assert.equal(startLabelX(start, end, 76, 520), 76)
  assert.equal(startLabelX(start, end, 76, 228), 0)
})
