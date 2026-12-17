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

  const items = [...(ann?.messages ?? []), ...(weather ? [weather] : [])]
  if (!items.length) return null

  const row = (hidden: boolean) => (
    <div className="ticker-row" aria-hidden={hidden || undefined}>
      {items.map((m, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px', whiteSpace: 'nowrap' }}>
          <span>{m}</span>
          <span aria-hidden style={{ color: C.yellow }}>✦</span>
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
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
