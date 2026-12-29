export type TelemetryRange = '5m' | '1h' | '4h' | '24h' | '7d'

const SERVER_TIME_ZONE = 'America/Toronto'

export function formatTelemetryStamp(timestamp: number, range: TelemetryRange): string {
  const options: Intl.DateTimeFormatOptions = range === '5m'
    ? { hour: 'numeric', minute: '2-digit', second: '2-digit' }
    : range === '7d'
      ? { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }
      : range === '24h'
        ? { weekday: 'short', hour: 'numeric', minute: '2-digit' }
        : { hour: 'numeric', minute: '2-digit' }

  return new Intl.DateTimeFormat('en-US', { timeZone: SERVER_TIME_ZONE, ...options }).format(new Date(timestamp))
}
