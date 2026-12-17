import { motion } from 'framer-motion'
import { C, F, LINKS } from '../brand'
import { TICKER_HEIGHT } from './Ticker'

const navLinks = [
  { label: 'Shop Online', href: LINKS.shopOnline },
  { label: 'Subscriptions', href: LINKS.subscriptions },
  { label: 'Our Cafes', href: LINKS.cafes },
  { label: 'Own a Bad Ass Cafe', href: LINKS.franchise },
]
const LINK_COLOR = 'rgba(26,20,16,0.78)'

export default function Navbar() {
  return (
    <div style={{ position: 'fixed', top: `${TICKER_HEIGHT + 14}px`, left: 0, right: 0, zIndex: 50, display: 'flex', justifyContent: 'center', padding: '0 20px' }}>
      <motion.nav
        initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          display: 'flex', alignItems: 'center', gap: '32px',
          padding: '8px 10px 8px 20px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.72)',
          border: '1px solid rgba(255,255,255,0.8)',
          backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 6px 24px rgba(26,20,16,0.14)',
        }}
      >
        <a href={LINKS.home} aria-label="Bad Ass Coffee of Hawaii home" style={{ display: 'flex' }}>
          <img src="/brand/badass-horizontal-fullcolor.png" alt="Bad Ass Coffee of Hawaii" style={{ height: '40px', width: 'auto', display: 'block' }} />
        </a>
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '24px' }}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{ fontFamily: F.headline, fontSize: '15px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: LINK_COLOR, textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = C.teal900 }}
              onMouseLeave={(e) => { e.currentTarget.style.color = LINK_COLOR }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <motion.a
          href={LINKS.shop}
          whileHover={{ scale: 1.04, backgroundColor: C.teal900 }}
          whileTap={{ scale: 0.97 }}
          style={{ fontFamily: F.headline, fontSize: '15px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none', background: C.teal500, padding: '9px 18px', borderRadius: '999px', whiteSpace: 'nowrap' }}
        >
          Shop
        </motion.a>
      </motion.nav>
    </div>
  )
}
