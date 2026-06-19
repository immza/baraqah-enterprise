import { Link } from 'react-router-dom'
import notes from '../data/notes'

export default function Notes() {
  return (
    <div className="container-page py-20">
      <div className="text-center mb-14">
        <span className="text-eyebrow">Notes</span>
        <h1 className="font-display text-3xl sm:text-4xl text-bone-100 mt-3">A Little Deeper Into the Deen</h1>
        <p className="text-bone-500 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
          Short reads on caring for what you wear and carry — from attar habits to mat care.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {notes.map((n) => (
          <Link
            key={n.slug}
            to={`/notes/${n.slug}`}
            className="block border border-gold-900/40 hover:border-gold-500/40 rounded-md p-6 transition-colors"
          >
            <span className="text-xs text-bone-500 tracking-wide">
              {new Date(n.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
            <h2 className="font-display text-bone-100 text-base mt-2 mb-2 leading-snug">{n.title}</h2>
            <p className="text-bone-500 text-sm leading-relaxed">{n.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
