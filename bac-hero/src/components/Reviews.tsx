import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { C, F } from '../brand'

// Real reviews only, word for word from Okendo. Edit public/reviews.json.
type Review = { quote: string; name: string; verified: boolean; product: string; url: string }
type Data = { heading: string; reviews: Review[] }

const Stars = () => (
  <span aria-label="Rated 5 out of 5 stars" style={{ color: C.yellow, fontSize: '18px', letterSpacing: '2px' }}>★★★★★</span>
)

export default function Reviews() {
  const [data, setData] = useState<Data | null>(null)
  useEffect(() => {
    fetch('/reviews.json', { cache: 'no-cache' }).then((r) => r.json()).then(setData).catch(() => setData(null))
  }, [])
  if (!data?.reviews?.length) return null

  return (
    <section style={{ background: C.cream, padding: '64px 24px 72px' }}>
      <h2 style={{ margin: '0 0 32px', textAlign: 'center', fontFamily: F.headline, fontWeight: 800, fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)', letterSpacing: '0.02em', textTransform: 'uppercase', color: C.ink }}>
        {data.heading}
      </h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', maxWidth: '1080px', margin: '0 auto' }}>
        {data.reviews.slice(0, 3).map((r, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{ flex: '1 1 300px', maxWidth: '340px', margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', padding: '24px', borderRadius: '14px', background: '#fff', boxShadow: '0 4px 18px rgba(26,20,16,0.07)' }}
          >
            <Stars />
            <blockquote style={{ margin: 0, flex: 1, fontFamily: F.body, fontSize: '16px', lineHeight: 1.55, color: C.ink }}>“{r.quote}”</blockquote>
            <figcaption style={{ fontFamily: F.body, fontSize: '14px', color: C.ink700 }}>
              <strong style={{ fontFamily: F.headline, fontSize: '16px', letterSpacing: '0.04em', textTransform: 'uppercase', color: C.ink }}>{r.name}</strong>
              {r.verified && <span style={{ marginLeft: '8px', fontSize: '12px', color: C.teal500 }}>✓ Verified buyer</span>}
              <a href={r.url} style={{ display: 'block', marginTop: '4px', color: C.rust600, textDecoration: 'none', fontWeight: 600 }}>{r.product}&nbsp;→</a>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
