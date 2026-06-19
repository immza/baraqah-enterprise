import { Link } from 'react-router-dom'
import { MessageCircle, ArrowRight, ShieldCheck, Gem, Globe2 } from 'lucide-react'
import logo from '../assets/logo.jpg'
import siteConfig from '../data/siteConfig'
import categories from '../data/products'
import notes from '../data/notes'
import CategoryCard from '../components/CategoryCard'
import StarDivider from '../components/StarDivider'

const pillars = [
  {
    icon: Gem,
    title: 'Blessings',
    body: 'Every piece we source carries intention, chosen to bring ease and goodness into your daily worship.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    body: `${siteConfig.totalOutlets} outlets, one standard. What you see is what you receive, every time.`,
  },
  {
    icon: Globe2,
    title: 'Provision',
    body: 'We import directly from the source, so quality never gets diluted by middlemen.',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-star-pattern bg-ink-950">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/95 to-ink-950 pointer-events-none" />
        <div className="container-page relative py-24 sm:py-32 flex flex-col items-center text-center">
          <img
            src={logo}
            alt="Baraqah Enterprise"
            className="h-28 w-28 sm:h-36 sm:w-36 rounded-full object-cover ring-1 ring-gold-500/50 mb-8"
          />
          <span className="text-eyebrow mb-4">{siteConfig.tagline}</span>
          <h1 className="font-display text-3xl sm:text-5xl text-bone-100 leading-tight max-w-3xl text-balance">
            {siteConfig.shortTagline}
          </h1>
          <p className="mt-6 text-bone-500 max-w-xl text-base leading-relaxed">
            A trusted retailer, wholesaler, importer and exporter of premium Sunnah-inspired
            products — sourced from renowned manufacturers across the Muslim world and beyond,
            available at {siteConfig.totalOutlets} outlets across {siteConfig.outletAreas.join(' and ')}.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-300 text-ink-950 text-sm tracking-[0.1em] uppercase font-body px-7 py-3.5 rounded-sm transition-colors"
            >
              Explore Products
              <ArrowRight size={16} />
            </Link>
            <a
              href={siteConfig.facebookMessenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-gold-500/50 hover:border-gold-300 text-bone-100 text-sm tracking-[0.1em] uppercase font-body px-7 py-3.5 rounded-sm transition-colors"
            >
              <MessageCircle size={16} />
              Message Us
            </a>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="container-page py-20">
        <div className="grid sm:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="text-center px-4">
              <p.icon className="mx-auto text-gold-400 mb-4" size={26} strokeWidth={1.5} />
              <h3 className="font-display text-bone-100 text-lg mb-2">{p.title}</h3>
              <p className="text-bone-500 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      {/* Categories */}
      <section className="container-page py-20">
        <div className="text-center mb-12">
          <span className="text-eyebrow">What We Carry</span>
          <h2 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3">Six Collections, One Standard</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      {/* Sourcing strip */}
      <section className="container-page py-20 text-center">
        <span className="text-eyebrow">Sourced From</span>
        <h2 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3 mb-8">
          Brought in Directly From
        </h2>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-3">
          {siteConfig.sourcingCountries.map((country) => (
            <span
              key={country}
              className="text-sm text-bone-300 border border-gold-900/50 rounded-full px-4 py-1.5"
            >
              {country}
            </span>
          ))}
        </div>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      {/* Notes preview */}
      <section className="container-page py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-eyebrow">From the Notes</span>
            <h2 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3">A Little Deeper Into the Deen</h2>
          </div>
          <Link to="/notes" className="text-sm text-gold-400 hover:text-gold-300 inline-flex items-center gap-1.5">
            Read all notes <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          {notes.slice(0, 3).map((n) => (
            <Link
              key={n.slug}
              to={`/notes/${n.slug}`}
              className="block border border-gold-900/40 rounded-md p-6 hover:border-gold-500/40 transition-colors"
            >
              <span className="text-xs text-bone-500 tracking-wide">
                {new Date(n.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <h3 className="font-display text-bone-100 text-base mt-2 mb-2 leading-snug">{n.title}</h3>
              <p className="text-bone-500 text-sm leading-relaxed">{n.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Outlet CTA */}
      <section className="container-page pb-24">
        <div className="border border-gold-900/40 rounded-md px-8 py-12 text-center bg-ink-800/60">
          <h2 className="font-display text-2xl text-bone-100 mb-3">Visit Us In Person</h2>
          <p className="text-bone-500 max-w-lg mx-auto mb-6 text-sm leading-relaxed">
            {siteConfig.totalOutlets} sister-concern outlets across {siteConfig.outletAreas.join(' & ')}, including our
            flagship at {siteConfig.primaryOutlet.line1}, {siteConfig.primaryOutlet.line2}, {siteConfig.primaryOutlet.city}.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm tracking-[0.1em] uppercase text-gold-400 hover:text-gold-300"
          >
            Find Our Outlets <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}
