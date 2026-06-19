import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import DomeCap from './DomeCap'
import CategoryIcon from './CategoryIcon'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/products/${category.slug}`} className="group flex flex-col">
      <DomeCap className="w-full h-12" />
      <div className="bg-ink-800 border border-t-0 border-gold-900/40 rounded-b-md px-6 pt-6 pb-7 flex-1 flex flex-col group-hover:border-gold-500/40 transition-colors">
        <CategoryIcon name={category.icon} className="text-gold-400 mb-4" size={28} />
        <h3 className="font-display text-bone-100 text-lg mb-2 leading-snug">{category.name}</h3>
        <p className="text-bone-500 text-sm leading-relaxed flex-1">{category.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase text-gold-400 group-hover:text-gold-300">
          Explore
          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  )
}
