import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { C, F, LINKS } from '../brand'

type Seller = { title: string; url: string; image: string; price: string }

const fade = (delay: number, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

// Live feed (Netlify function) first, then the snapshot file.
async function loadTopSellers(): Promise<Seller[]> {
  for (const url of ['/.netlify/functions/top-sellers', '/top-sellers.json']) {
    try {
      const r = await fetch(url, { cache: 'no-cache' })
      if (!r.ok) continue
      const j = await r.json()
      if (Array.isArray(j.items) && j.items.length) return j.items.slice(0, 3)
    } catch { /* try next */ }
  }
  return []
}

const BagIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" />
  </svg>
)
const CupIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M8 3v3M12 3v3" />
  </svg>
)

function PathCard({ href, label, color, hover, icon, note, noteHref }: { href: string; label: string; color: string; hover: string; icon: ReactNode; note: string; noteHref: string }) {
  return (
    <div style={{ flex: '1 1 0', width: '100%', maxWidth: '330px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '18px 20px 16px', borderRadius: '14px', background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', boxShadow: '0 4px 16px rgba(26,20,16,0.06)' }}>
      <motion.a
        href={href}
        whileHover={{ scale: 1.04, backgroundColor: hover }}
        whileTap={{ scale: 0.97 }}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%', padding: '14px 22px', borderRadius: '8px', fontFamily: F.headline, fontSize: '19px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none', background: color, boxShadow: `0 6px 18px ${color}55` }}
      >
        {icon}
        {label}
      </motion.a>
      <a href={noteHref} style={{ fontFamily: F.body, fontSize: '13px', lineHeight: 1.4, fontWeight: 600, color: C.ink, textAlign: 'center', textDecoration: 'none', textShadow: '0 0 8px rgba(255,250,240,0.9), 0 0 2px rgba(255,250,240,0.9)' }}>
        {note}
      </a>
    </div>
  )
}

export default function Hero() {
  const [sellers, setSellers] = useState<Seller[]>([])
  useEffect(() => { loadTopSellers().then(setSellers) }, [])

  return (
    <section style={{ position: 'relative', width: '100%', minHeight: 'max(100svh, 820px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <video style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} src="/hero.mp4" autoPlay muted loop playsInline />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(255,250,240,0.42) 0%, rgba(255,250,240,0.18) 38%, transparent 55%, rgba(26,20,16,0.35) 76%, rgba(26,20,16,0.75) 100%)' }} />
      <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 'min(1100px, 100%)', height: '70%', background: 'radial-gradient(ellipse at 50% 50%, rgba(255,250,240,0.68) 0%, rgba(255,250,240,0.35) 45%, transparent 74%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 10, flex: '1 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: 'max(17vh, 140px) 24px 32px' }}>
        <motion.p {...fade(0.1, 12)} style={{ fontFamily: F.script, fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', lineHeight: 1.1, color: C.rust600, margin: '0 0 2px' }}>
          Aloha, coffee lover
        </motion.p>

        <motion.h1 {...fade(0.2, 22)} style={{ margin: 0, fontFamily: F.headline, fontWeight: 800, fontSize: 'clamp(2.6rem, 6.4vw, 5rem)', lineHeight: 0.95, letterSpacing: '0.01em', textTransform: 'uppercase', color: C.ink }}>
          Bold coffee.<br />Bad Ass attitude.
        </motion.h1>

        <motion.p {...fade(0.34)} style={{ margin: '18px 0 0', maxWidth: '500px', fontFamily: F.body, fontSize: '16px', lineHeight: 1.55, color: C.ink700 }}>
          Bad Ass Signature Blends, Island Inspired Flavored Favorites and 100% Hawaiian Coffees, roasted and shipped to your door or drop in and pick up a bag at your local cafe.
        </motion.p>

        {/* Two separate experiences: online vs. cafes */}
        <motion.div {...fade(0.48)} className="flex flex-col sm:flex-row items-center sm:items-stretch" style={{ justifyContent: 'center', gap: '14px', marginTop: '28px', width: '100%', maxWidth: '760px' }}>
          <PathCard
            href={LINKS.shop}
            label="Shop Online"
            color={C.teal500}
            hover={C.teal900}
            icon={<BagIcon />}
            note="Every subscription order of 2 bags or more ships free always"
            noteHref={LINKS.subscriptions}
          />
          <div aria-hidden style={{ flex: '0 0 auto', alignSelf: 'center', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.ink, color: C.cream, fontFamily: F.headline, fontWeight: 700, fontSize: '15px', letterSpacing: '0.08em', textTransform: 'uppercase', boxShadow: '0 4px 14px rgba(26,20,16,0.3)' }}>
            or
          </div>
          <PathCard
            href={LINKS.cafes}
            label="Visit Our Cafes"
            color={C.rust600}
            hover="#7D2E1A"
            icon={<CupIcon />}
            note="Order your favorite drink online and pick it up in the cafe"
            noteHref={LINKS.cafes}
          />
        </motion.div>
      </div>

      {/* What customers are buying */}
      {sellers.length > 0 && (
        <motion.div {...fade(0.7)} style={{ position: 'relative', zIndex: 10, padding: '18px 24px 26px', textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', fontFamily: F.headline, fontSize: '13px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
            What our customers are buying <span style={{ color: C.yellow }}>· Top sellers this week</span>
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', maxWidth: '980px', margin: '0 auto' }}>
            {sellers.map((s, i) => (
              <motion.a
                key={s.url}
                href={s.url}
                whileHover={{ y: -3 }}
                style={{ flex: '1 1 260px', maxWidth: '310px', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px 10px 10px', borderRadius: '12px', background: 'rgba(26,20,16,0.45)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', textAlign: 'left', textDecoration: 'none' }}
              >
                <span style={{ position: 'relative', flex: '0 0 auto' }}>
                  <img src={s.image} alt="" width={58} height={58} loading="lazy" style={{ width: '58px', height: '58px', objectFit: 'cover', borderRadius: '8px', background: C.cream, display: 'block' }} />
                  <span style={{ position: 'absolute', top: '-6px', left: '-6px', width: '22px', height: '22px', borderRadius: '50%', background: C.yellow, color: C.ink, fontFamily: F.headline, fontWeight: 800, fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                </span>
                <span style={{ minWidth: 0 }}>
                  <span className="clamp-2" style={{ fontFamily: F.body, fontSize: '14px', lineHeight: 1.3, color: '#fff' }}>{s.title}</span>
                  <span style={{ display: 'block', marginTop: '4px', fontFamily: F.headline, fontSize: '14px', fontWeight: 700, letterSpacing: '0.04em', color: C.cream }}>${s.price} · Shop now →</span>
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  )
}
