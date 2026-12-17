import { motion } from 'framer-motion'
import { C, F, LINKS } from '../brand'

// TODO: replace with real customer reviews (quote + name + source). Never invent these.
const reviews = [
  { quote: '[REAL REVIEW HERE]', name: '[Customer name]', source: '[Source]' },
  { quote: '[REAL REVIEW HERE]', name: '[Customer name]', source: '[Source]' },
  { quote: '[REAL REVIEW HERE]', name: '[Customer name]', source: '[Source]' },
]

const fade = (delay: number, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh', minHeight: '640px', overflow: 'hidden' }}>
      <video style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} src="/hero.mp4" autoPlay muted loop playsInline />
      {/* Overlays: light wash at top for dark text, deeper ink at bottom for the review strip */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(255,250,240,0.42) 0%, rgba(255,250,240,0.18) 38%, transparent 55%, rgba(26,20,16,0.35) 78%, rgba(26,20,16,0.72) 100%)' }} />
      <div style={{ position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)', width: 'min(1100px, 100%)', height: '70%', background: 'radial-gradient(ellipse at 50% 50%, rgba(255,250,240,0.68) 0%, rgba(255,250,240,0.35) 45%, transparent 74%)', pointerEvents: 'none' }} />

      {/* Top-anchored content */}
      <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '15vh 24px 0' }}>
        <motion.span
          {...fade(0.1, 10)}
          style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 14px', borderRadius: '999px', background: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.7)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', fontFamily: F.headline, fontSize: '12px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: C.teal900, marginBottom: '14px' }}
        >
          Born in Hawaii
        </motion.span>

        <motion.p
          {...fade(0.18, 12)}
          style={{ fontFamily: F.script, fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', lineHeight: 1.1, color: C.rust600, margin: '0 0 2px' }}
        >
          Aloha, coffee lover
        </motion.p>

        <motion.h1
          {...fade(0.26, 22)}
          style={{ margin: 0, fontFamily: F.headline, fontWeight: 800, fontSize: 'clamp(2.6rem, 6.4vw, 5rem)', lineHeight: 0.95, letterSpacing: '0.01em', textTransform: 'uppercase', color: C.ink }}
        >
          Bold coffee.<br />Bad Ass attitude.
        </motion.h1>

        <motion.p
          {...fade(0.4)}
          style={{ margin: '18px 0 0', maxWidth: '480px', fontFamily: F.body, fontSize: '16px', lineHeight: 1.55, color: C.ink700 }}
        >
          Signature blends, flavored favorites and 100% Maui coffee, roasted and shipped to your door.
        </motion.p>

        <motion.div {...fade(0.54)} style={{ display: 'flex', alignItems: 'center', gap: '13px', marginTop: '28px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <motion.a
            href={LINKS.shop}
            whileHover={{ scale: 1.04, backgroundColor: C.teal900 }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: '14px 28px', borderRadius: '8px', fontFamily: F.headline, fontSize: '18px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none', background: C.teal500, boxShadow: '0 6px 20px rgba(4,79,89,0.3)' }}
          >
            Shop Coffee
          </motion.a>
          <motion.a
            href={LINKS.subscriptions}
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.92)' }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: '14px 28px', borderRadius: '8px', fontFamily: F.headline, fontSize: '18px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.teal900, textDecoration: 'none', background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.8)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
          >
            Explore Subscriptions
          </motion.a>
        </motion.div>

        <motion.p {...fade(0.62)} style={{ marginTop: '14px', fontFamily: F.body, fontSize: '13px', color: C.ink700 }}>
          Every subscription order of 2 bags or more ships free always
        </motion.p>
      </div>

      {/* Review strip */}
      <motion.div
        {...fade(0.75)}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10, padding: '20px 24px 28px', textAlign: 'center' }}
      >
        <p style={{ margin: '0 0 14px', fontFamily: F.headline, fontSize: '12px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>
          What our customers say
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', maxWidth: '980px', margin: '0 auto' }}>
          {reviews.map((r, i) => (
            <figure
              key={i}
              style={{ flex: '1 1 260px', maxWidth: '310px', padding: '14px 18px', borderRadius: '12px', background: 'rgba(26,20,16,0.38)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', textAlign: 'left' }}
            >
              <blockquote style={{ fontFamily: F.body, fontSize: '14px', lineHeight: 1.45, color: '#fff' }}>“{r.quote}”</blockquote>
              <figcaption style={{ marginTop: '8px', fontFamily: F.headline, fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.cream }}>
                {r.name} <span style={{ fontWeight: 600, color: 'rgba(252,236,208,0.65)' }}>· {r.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
