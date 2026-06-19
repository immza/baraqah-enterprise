import { Mail, MessageCircle, Facebook, MapPin } from 'lucide-react'
import siteConfig from '../data/siteConfig'
import StarDivider from '../components/StarDivider'

export default function Contact() {
  const waLink = `https://wa.me/${siteConfig.whatsappNumber}`
  const mapQuery = encodeURIComponent(
    `${siteConfig.primaryOutlet.line1}, ${siteConfig.primaryOutlet.line2}, ${siteConfig.primaryOutlet.city}`
  )
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

  return (
    <div className="container-page py-20">
      <div className="text-center mb-14">
        <span className="text-eyebrow">Get In Touch</span>
        <h1 className="font-display text-3xl sm:text-4xl text-bone-100 mt-3">We&rsquo;d Love to Hear From You</h1>
        <p className="text-bone-500 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
          For orders, wholesale enquiries, or anything else — reach us directly through any of the
          channels below.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
        <a
          href={`mailto:${siteConfig.email}`}
          className="border border-gold-900/40 hover:border-gold-500/40 rounded-md p-7 text-center transition-colors"
        >
          <Mail className="mx-auto text-gold-400 mb-3" size={24} strokeWidth={1.5} />
          <h3 className="font-display text-bone-100 text-sm mb-1">Email</h3>
          <p className="text-bone-500 text-xs break-all">{siteConfig.email}</p>
        </a>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gold-900/40 hover:border-gold-500/40 rounded-md p-7 text-center transition-colors"
        >
          <MessageCircle className="mx-auto text-gold-400 mb-3" size={24} strokeWidth={1.5} />
          <h3 className="font-display text-bone-100 text-sm mb-1">WhatsApp</h3>
          <p className="text-bone-500 text-xs">{siteConfig.whatsappDisplay}</p>
        </a>

        <a
          href={siteConfig.facebookPage}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gold-900/40 hover:border-gold-500/40 rounded-md p-7 text-center transition-colors"
        >
          <Facebook className="mx-auto text-gold-400 mb-3" size={24} strokeWidth={1.5} />
          <h3 className="font-display text-bone-100 text-sm mb-1">Facebook</h3>
          <p className="text-bone-500 text-xs">Message our page</p>
        </a>
      </div>

      <div className="container-page px-0">
        <StarDivider className="mb-16" />
      </div>

      <div className="max-w-2xl mx-auto text-center">
        <MapPin className="mx-auto text-gold-400 mb-4" size={26} strokeWidth={1.5} />
        <span className="text-eyebrow">Flagship Outlet</span>
        <h2 className="font-display text-2xl text-bone-100 mt-3 mb-2">{siteConfig.primaryOutlet.name}</h2>
        <p className="text-bone-300 text-sm leading-relaxed mb-1">{siteConfig.primaryOutlet.line1}</p>
        <p className="text-bone-300 text-sm leading-relaxed mb-1">{siteConfig.primaryOutlet.line2}</p>
        <p className="text-bone-300 text-sm leading-relaxed mb-6">{siteConfig.primaryOutlet.city}</p>
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm tracking-[0.1em] uppercase text-gold-400 hover:text-gold-300"
        >
          Open in Google Maps
        </a>
        <p className="text-bone-500 text-xs mt-10 leading-relaxed">
          Plus {siteConfig.totalOutlets - 1} more sister-concern outlets across{' '}
          {siteConfig.outletAreas.join(' & ')} — message us on WhatsApp for the location nearest you.
        </p>
      </div>
    </div>
  )
}
