import { Gem, ShieldCheck, Globe2, Store } from 'lucide-react'
import siteConfig from '../data/siteConfig'
import StarDivider from '../components/StarDivider'

export default function About() {
  return (
    <div>
      <section className="container-page py-20 text-center">
        <span className="text-eyebrow">Our Story</span>
        <h1 className="font-display text-3xl sm:text-4xl text-bone-100 mt-3 max-w-2xl mx-auto leading-tight">
          {siteConfig.shortTagline}
        </h1>
        <p className="text-bone-500 max-w-2xl mx-auto mt-6 text-base leading-relaxed">
          Baraqah Enterprise is a trusted retailer, wholesaler, importer and exporter of premium
          Sunnah-inspired products, sourced from renowned manufacturers across the Muslim world
          and beyond. From attars distilled in the Hejaz to prayer mats woven in Anatolia, every
          item we bring in is chosen with one question in mind: would we be comfortable putting
          this in our own homes?
        </p>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      <section className="container-page py-20">
        <div className="grid sm:grid-cols-3 gap-8 text-center">
          <div className="px-4">
            <Gem className="mx-auto text-gold-400 mb-4" size={26} strokeWidth={1.5} />
            <h3 className="font-display text-bone-100 text-lg mb-2">Blessings</h3>
            <p className="text-bone-500 text-sm leading-relaxed">
              We see what we sell as more than product — attar, a cap, a prayer mat, each one
              touches a moment of worship. That weight shapes how carefully we source.
            </p>
          </div>
          <div className="px-4">
            <ShieldCheck className="mx-auto text-gold-400 mb-4" size={26} strokeWidth={1.5} />
            <h3 className="font-display text-bone-100 text-lg mb-2">Trust</h3>
            <p className="text-bone-500 text-sm leading-relaxed">
              {siteConfig.totalOutlets} outlets across {siteConfig.outletAreas.join(' and ')}, run to one
              standard. Whichever location you visit, the quality is the same.
            </p>
          </div>
          <div className="px-4">
            <Globe2 className="mx-auto text-gold-400 mb-4" size={26} strokeWidth={1.5} />
            <h3 className="font-display text-bone-100 text-lg mb-2">Provision</h3>
            <p className="text-bone-500 text-sm leading-relaxed">
              We import directly from {siteConfig.sourcingCountries.slice(0, 4).join(', ')} and beyond,
              cutting out the middlemen who usually dilute quality.
            </p>
          </div>
        </div>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      <section className="container-page py-20">
        <div className="text-center mb-12">
          <span className="text-eyebrow">What We Bring In</span>
          <h2 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3">Sourced With Intention</h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-4 max-w-3xl mx-auto text-sm text-bone-300 leading-relaxed">
          <li><span className="text-gold-400">Attars</span> — Saudi Arabia, UAE, Oman, Turkey, Malaysia</li>
          <li><span className="text-gold-400">Islamic caps</span> — handcrafted locally, plus Malaysia, Pakistan, Turkey</li>
          <li><span className="text-gold-400">Prayer mats</span> — Turkey, China</li>
          <li><span className="text-gold-400">Attar bottles & accessories</span> — China</li>
          <li><span className="text-gold-400">Hijab, abaya & burqa</span> — Saudi Arabia, UAE</li>
          <li><span className="text-gold-400">Alcohol-free perfumes</span> — Saudi Arabia, UAE</li>
        </ul>
      </section>

      <div className="container-page">
        <StarDivider />
      </div>

      <section className="container-page py-20 text-center">
        <Store className="mx-auto text-gold-400 mb-4" size={28} strokeWidth={1.5} />
        <span className="text-eyebrow">Find Us</span>
        <h2 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3 mb-4">
          {siteConfig.totalOutlets} Outlets Across {siteConfig.outletAreas.join(' & ')}
        </h2>
        <p className="text-bone-500 max-w-xl mx-auto text-sm leading-relaxed">
          Our flagship is at {siteConfig.primaryOutlet.line1}, {siteConfig.primaryOutlet.line2},{' '}
          {siteConfig.primaryOutlet.city} — with sister-concern outlets across {siteConfig.outletAreas.join(' and ')}{' '}
          for you to browse and collect in person.
        </p>
      </section>
    </div>
  )
}
