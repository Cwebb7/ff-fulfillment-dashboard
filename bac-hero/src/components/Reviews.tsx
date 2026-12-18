import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { C, F } from '../brand'

// Real Okendo reviews only, word for word. Edit public/reviews.json.
type Review = { quote: string; name: string; verified: boolean; product: string; url: string }

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  useEffect(() => {
    fetch('/reviews.json', { cache: 'no-cache' }).then((r) => r.json())
      .then((d) => setReviews((d.reviews ?? []).filter((r: Review) => r.quote?.trim() && r.name?.trim()).slice(0, 3)))
      .catch(() => setReviews([]))
  }, [])
  if (!reviews.length) return null

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} style={{ width: '100%', maxWidth: '1440px', marginTop: 'auto', paddingTop: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
        {reviews.map((r, i) => (
          <a
            key={i}
            href={r.url}
            style={{ flex: '1 1 300px', minWidth: 0, maxWidth: '460px', display: 'flex', flexDirection: 'column', gap: '4px', padding: '10px 16px', borderRadius: '12px', background: 'rgba(26,20,16,0.5)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', textAlign: 'left', textDecoration: 'none' }}
          >
            <span style={{ fontFamily: F.body, fontSize: '13px', lineHeight: 1.4, color: '#fff' }}>“{r.quote}”</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: F.body, fontSize: '12px', color: 'rgba(252,236,208,0.85)', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              <span aria-label="Rated 5 out of 5 stars" style={{ color: C.yellow, fontSize: '12px', letterSpacing: '1px' }}>★★★★★</span>
              <strong style={{ fontFamily: F.headline, fontSize: '13px', letterSpacing: '0.05em', textTransform: 'uppercase', color: C.cream }}>{r.name}</strong>
              {r.verified && <span style={{ color: '#8fd3da' }}>✓ Verified</span>}
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>· {r.product}</span>
            </span>
          </a>
        ))}
      </div>
    </motion.div>
  )
}
