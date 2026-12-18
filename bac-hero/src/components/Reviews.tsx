import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { C, F } from '../brand'

// Real reviews only, word for word. Edit public/reviews.json (empty quotes are hidden).
type Review = { kind: 'online' | 'cafe'; quote: string; name: string; detail: string; source: string; url: string }

const BagIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>
)
const CupIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" /></svg>
)

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  useEffect(() => {
    fetch('/reviews.json', { cache: 'no-cache' }).then((r) => r.json())
      .then((d) => setReviews((d.reviews ?? []).filter((r: Review) => r.quote?.trim() && r.name?.trim()).slice(0, 3)))
      .catch(() => setReviews([]))
  }, [])
  if (!reviews.length) return null

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} style={{ width: '100%', maxWidth: '1000px', marginTop: '28px' }}>
      <p style={{ margin: '0 0 10px', fontFamily: F.headline, fontSize: '13px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#fff', textShadow: '0 1px 6px rgba(26,20,16,0.6)' }}>
        What our customers say
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
        {reviews.map((r, i) => {
          const cafe = r.kind === 'cafe'
          const Tag = r.url ? 'a' : 'div'
          return (
            <Tag
              key={i}
              {...(r.url ? { href: r.url } : {})}
              style={{ flex: '1 1 260px', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '6px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(26,20,16,0.5)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', textAlign: 'left', textDecoration: 'none' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span aria-label="Rated 5 out of 5 stars" style={{ color: C.yellow, fontSize: '14px', letterSpacing: '1px' }}>★★★★★</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '2px 8px', borderRadius: '999px', background: cafe ? C.rust600 : C.teal500, color: '#fff', fontFamily: F.headline, fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {cafe ? <CupIcon /> : <BagIcon />}{cafe ? 'Cafe' : 'Online'}
                </span>
              </span>
              <span className="clamp-2" style={{ fontFamily: F.body, fontSize: '14px', lineHeight: 1.4, color: '#fff' }}>“{r.quote}”</span>
              <span style={{ fontFamily: F.body, fontSize: '12px', color: 'rgba(252,236,208,0.85)' }}>
                <strong style={{ fontFamily: F.headline, fontSize: '13px', letterSpacing: '0.05em', textTransform: 'uppercase', color: C.cream }}>{r.name}</strong>
                {[r.source, r.detail].filter(Boolean).map((t) => ` · ${t}`).join('')}
              </span>
            </Tag>
          )
        })}
      </div>
    </motion.div>
  )
}
