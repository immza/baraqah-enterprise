import { MessageCircle } from 'lucide-react'
import DomeCap from './DomeCap'
import siteConfig from '../data/siteConfig'

export default function ProductCard({ product, categoryName }) {
  const message = encodeURIComponent(
    `Assalamu Alaikum, I'd like to order: ${product.name} (${categoryName}).`
  )
  const orderLink = `${siteConfig.facebookMessenger}?text=${message}`

  return (
    <div className="group flex flex-col">
      <DomeCap className="w-full h-10" />
      <div className="bg-ink-800 border border-t-0 border-gold-900/40 rounded-b-md px-5 pt-5 pb-6 flex-1 flex flex-col group-hover:border-gold-500/30 transition-colors">
        <div className="aspect-[4/3] mb-4 rounded bg-ink-900 border border-gold-900/30 flex items-center justify-center overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="font-display text-gold-500/30 text-xs tracking-[0.3em] uppercase">Photo coming soon</span>
          )}
        </div>
        <h3 className="font-display text-bone-100 text-base mb-1.5">{product.name}</h3>
        <p className="text-bone-500 text-sm leading-relaxed flex-1">{product.description}</p>
        <a
          href={orderLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 text-xs tracking-[0.15em] uppercase font-body text-ink-950 bg-gold-500 hover:bg-gold-300 rounded-sm py-2.5 transition-colors"
        >
          <MessageCircle size={14} />
          Order via Messenger
        </a>
      </div>
    </div>
  )
}
