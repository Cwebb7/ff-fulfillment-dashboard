import { useEffect, useState, type ReactNode } from 'react'
import { C, F } from '../brand'

type Announcements = { messages: string[]; showKonaWeather: boolean }

// Live Kona weather from the National Weather Service (free, open data, no key).
// Station PHKO = Kona International Airport. Recent observations, newest first.
const NWS_URL = 'https://api.weather.gov/stations/PHKO/observations?limit=6'
const MAX_AGE_MS = 3 * 60 * 60 * 1000 // ignore readings older than 3 hours

type NwsObs = { properties?: { timestamp?: string; icon?: string; textDescription?: string; temperature?: { value: number | null; unitCode?: string } } }

type Sky = 'sun' | 'partly' | 'moon' | 'moonPartly' | 'cloudy' | 'rain' | null
type Weather = { text: string; sky: Sky }

// Map the NWS condition text to one of four icons.
// Night: NWS icon URLs contain /night/; otherwise fall back to Kona local time (about 6:30pm-6:30am).
function isNight(icon: string | undefined, timestamp: string): boolean {
  if (icon?.includes('/night/')) return true
  if (icon?.includes('/day/')) return false
  const hm = new Intl.DateTimeFormat('en-US', { timeZone: 'Pacific/Honolulu', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).format(new Date(timestamp))
  const [h, m] = hm.split(':').map(Number)
  const mins = h * 60 + m
  return mins < 6 * 60 + 30 || mins >= 18 * 60 + 30
}

function skyFrom(desc: string, night: boolean): Sky {
  const s = skyDay(desc)
  if (night && s === 'sun') return 'moon'
  if (night && s === 'partly') return 'moonPartly'
  return s
}

function skyDay(desc: string): Sky {
  const d = desc.toLowerCase()
  if (/rain|shower|drizzle|thunder|storm/.test(d)) return 'rain'
  if (/partly|few clouds|mostly sunny|mostly clear|scattered/.test(d)) return 'partly'
  if (/cloud|overcast|fog|mist|haze/.test(d)) return 'cloudy'
  if (/clear|sunny|fair/.test(d)) return 'sun'
  return null
}

const SUN = <><circle cx="12" cy="12" r="4" fill={C.yellow} stroke={C.yellow} /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke={C.yellow} /></>
const MOON = <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill={C.yellow} stroke={C.yellow} />
const CLOUD = (y = 0) => <path transform={`translate(0 ${y})`} d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 11.5 3.3 3.3 0 0 0 7 18z" fill={C.cream} stroke={C.cream} />
const SKY_ICON: Record<Exclude<Sky, null>, ReactNode> = {
  sun: SUN,
  partly: <><g transform="translate(-3 -4) scale(0.75)">{SUN}</g><path d="M9 20h9a3.5 3.5 0 0 0 .4-6.97A5 5 0 0 0 8.7 13.4 3.3 3.3 0 0 0 9 20z" fill={C.cream} stroke={C.teal900} strokeWidth="1.2" /></>,
  moon: MOON,
  moonPartly: <><g transform="translate(-3 -4) scale(0.75)">{MOON}</g><path d="M9 20h9a3.5 3.5 0 0 0 .4-6.97A5 5 0 0 0 8.7 13.4 3.3 3.3 0 0 0 9 20z" fill={C.cream} stroke={C.teal900} strokeWidth="1.2" /></>,
  cloudy: CLOUD(1),
  rain: <>{CLOUD(-3)}<path d="M8 19l-1 3M12 19l-1 3M16 19l-1 3" stroke={C.cream} /></>,
}

function SkyIcon({ sky }: { sky: Sky }) {
  if (!sky) return null
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginRight: '8px' }}>
      {SKY_ICON[sky]}
    </svg>
  )
}

const label = (f: number, d: string, sky: Sky): Weather =>
  ({ text: `Right now in Kona, HI: ${Math.round(f)}°F${d && d.length <= 24 ? ` · ${d}` : ''}`, sky })

// 1) Measured reading from the Kona airport station, if it reported a temperature recently.
async function fromStation(): Promise<Weather | null> {
  const res = await fetch(NWS_URL)
  if (!res.ok) return null
  const j = await res.json()
  const obs: NwsObs[] = Array.isArray(j?.features) ? j.features : []
  for (const o of obs) {
    const p = o.properties
    const v = p?.temperature?.value
    if (typeof v !== 'number' || !p?.timestamp) continue
    if (Date.now() - Date.parse(p.timestamp) > MAX_AGE_MS) return null
    const f = p.temperature?.unitCode?.endsWith('degF') ? v : v * 9 / 5 + 32
    const d = (p.textDescription ?? '').trim()
    return label(f, d, skyFrom(d, isNight(p.icon, p.timestamp)))
  }
  return null
}

// 2) Fallback: NWS hourly forecast for Kailua-Kona, current hour (the station often skips temperature).
const NWS_HOURLY = 'https://api.weather.gov/gridpoints/HFO/232,70/forecast/hourly'
type Period = { startTime: string; endTime: string; temperature: number; temperatureUnit: string; isDaytime: boolean; shortForecast: string }

async function fromForecast(): Promise<Weather | null> {
  const res = await fetch(NWS_HOURLY)
  if (!res.ok) return null
  const j = await res.json()
  const periods: Period[] = j?.properties?.periods ?? []
  const now = Date.now()
  const p = periods.find((x) => Date.parse(x.startTime) <= now && now < Date.parse(x.endTime))
  if (!p || typeof p.temperature !== 'number') return null
  const f = p.temperatureUnit === 'C' ? p.temperature * 9 / 5 + 32 : p.temperature
  const d = (p.shortForecast ?? '').trim()
  return label(f, d, skyFrom(d, !p.isDaytime))
}

async function fetchKona(): Promise<Weather | null> {
  try {
    const w = await fromStation()
    if (w) return w
  } catch { /* fall through */ }
  return fromForecast()
}

export const TICKER_HEIGHT = 36

export default function Ticker() {
  const [ann, setAnn] = useState<Announcements | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)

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

  const base: Weather[] = [...(ann?.messages ?? []).map((text) => ({ text, sky: null as Sky })), ...(weather ? [weather] : [])]
  if (!base.length) return null
  // Repeat short lists so one row is always wider than the screen (no gap while scrolling).
  const reps = Math.max(1, Math.ceil(10 / base.length))
  const items = Array.from({ length: reps }, () => base).flat()

  const row = (hidden: boolean) => (
    <div className="ticker-row" aria-hidden={hidden || undefined}>
      {items.map((m, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px', whiteSpace: 'nowrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center' }}><SkyIcon sky={m.sky} />{m.text}</span>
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
