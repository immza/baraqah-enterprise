import { Link } from 'react-router-dom'
import { Mail, MessageCircle, Facebook, MapPin } from 'lucide-react'
import siteConfig from '../data/siteConfig'
import StarDivider from './StarDivider'

export default function Footer() {
  const waLink = `https://wa.me/${siteConfig.whatsappNumber}`

  return (
    <footer className="bg-ink-900 border-t border-gold-900/40 mt-24">
      <div className="container-page py-14">
        <div className="grid sm:grid-cols-3 gap-10">
          <div>
            <h3 className="font-display text-gold-400 tracking-[0.2em] text-sm mb-3">BARAQAH ENTERPRISE</h3>
            <p className="text-bone-500 text-sm leading-relaxed">{siteConfig.shortTagline}</p>
          </div>

          <div>
            <h4 className="text-eyebrow mb-3">Navigate</h4>
            <ul className="space-y-2 text-sm text-bone-300">
              <li><Link to="/products" className="hover:text-gold-300">Products</Link></li>
              <li><Link to="/about" className="hover:text-gold-300">About</Link></li>
              <li><Link to="/notes" className="hover:text-gold-300">Notes</Link></li>
              <li><Link to="/contact" className="hover:text-gold-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-eyebrow mb-3">Reach Us</h4>
            <ul className="space-y-2 text-sm text-bone-300">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-gold-500 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-300 break-all">{siteConfig.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={15} className="text-gold-500 shrink-0" />
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{siteConfig.whatsappDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <Facebook size={15} className="text-gold-500 shrink-0" />
                <a href={siteConfig.facebookPage} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">Facebook Page</a>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <MapPin size={15} className="text-gold-500 shrink-0 mt-0.5" />
                <span>{siteConfig.primaryOutlet.line1}, {siteConfig.primaryOutlet.line2}, {siteConfig.primaryOutlet.city}</span>
              </li>
            </ul>
          </div>
        </div>

        <StarDivider className="my-10" />

        <p className="text-center text-xs text-bone-500 tracking-wide">
          © {new Date().getFullYear()} Baraqah Enterprise — {siteConfig.tagline}
        </p>
      </div>
    </footer>
  )
}
