import { useEffect, useState } from 'react'
import { C, F } from '../brand'

type Announcements = { messages: string[]; showKonaWeather: boolean }

// Kailua-Kona, HI
const KONA = { lat: 19.64, lon: -155.99 }

function describe(code: number): string {
  if (code === 0) return 'Sunny'
  if (code <= 2) return 'Partly cloudy'
  if (code === 3) return 'Cloudy'
  if (code <= 48) return 'Foggy'
  if (code <= 67 || (code >= 80 && code <= 82)) return 'Showers'
  if (code >= 95) return 'Thunderstorms'
  return ''
}

async function fetchKona(): Promise<string | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${KONA.lat}&longitude=${KONA.lon}&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=Pacific%2FHonolulu`
  const res = await fetch(url)
  if (!res.ok) return null
  const j = await res.json()
  const t = j?.current?.temperature_2m
  if (typeof t !== 'number') return null
  const d = describe(j.current.weather_code)
  return `Right now in Kona, HI: ${Math.round(t)}°F${d ? ` · ${d}` : ''}`
}

export const TICKER_HEIGHT = 36

export default function Ticker() {
  const [ann, setAnn] = useState<Announcements | null>(null)
  const [weather, setWeather] = useState<string | null>(null)

  useEffect(() => {
    fetch('/announcements.json', { cache: 'no-cache' }).then((r) => r.json()).then(setAnn).catch(() => setAnn({ messages: [], showKonaWeather: true }))
  }, [])

  useEffect(() => {
    if (!ann?.showKonaWeather) return
    const load = () => fetchKona().then(setWeather).catch(() => setWeather(null))
    load()
    const id = setInterval(load, 15 * 60 * 1000)
    return () => clearInterval(id)
  }, [ann?.showKonaWeather])

  const base = [...(ann?.messages ?? []), ...(weather ? [weather] : [])]
  if (!base.length) return null
  // Repeat short lists so one row is always wider than the screen (no gap while scrolling).
  const reps = Math.max(1, Math.ceil(10 / base.length))
  const items = Array.from({ length: reps }, () => base).flat()

  const row = (hidden: boolean) => (
    <div className="ticker-row" aria-hidden={hidden || undefined}>
      {items.map((m, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px', whiteSpace: 'nowrap' }}>
          <span>{m}</span>
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.yellow} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}>
            <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M8 3v3M12 3v3" />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <div
      role="region"
      aria-label="Announcements"
      className="ticker"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60, height: `${TICKER_HEIGHT}px`, background: C.teal900, color: C.cream, fontFamily: F.headline, fontSize: '14px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', overflow: 'hidden', display: 'flex', alignItems: 'center' }}
    >
      <div className="ticker-track" style={{ animationDuration: `${items.length * 7}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
