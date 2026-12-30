import assert from 'node:assert/strict'
import test from 'node:test'

import { formatTelemetryStamp } from '../app/lib/telemetry-time.ts'

test('long telemetry ranges give each sample a distinct local-time label', () => {
  const start = Date.parse('2026-12-22T05:00:00Z')
  const daySamples = Array.from({ length: 289 }, (_, index) => start + index * 5 * 60_000)
  const weekSamples = Array.from({ length: 337 }, (_, index) => start + index * 30 * 60_000)

  assert.equal(new Set(daySamples.map((time) => formatTelemetryStamp(time, '24h'))).size, daySamples.length)
  assert.equal(new Set(weekSamples.map((time) => formatTelemetryStamp(time, '7d'))).size, weekSamples.length)
})

test('short telemetry ranges retain their existing labels', () => {
  const timestamp = Date.parse('2026-12-29T19:00:00Z')

  assert.equal(formatTelemetryStamp(timestamp, '5m'), '2:00:00 PM')
  assert.equal(formatTelemetryStamp(timestamp, '1h'), '2:00 PM')
  assert.equal(formatTelemetryStamp(timestamp, '4h'), '2:00 PM')
})
