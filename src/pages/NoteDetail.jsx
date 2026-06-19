import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import notes from '../data/notes'

export default function NoteDetail() {
  const { noteSlug } = useParams()
  const note = notes.find((n) => n.slug === noteSlug)

  if (!note) return <Navigate to="/notes" replace />

  return (
    <div className="container-page py-20 max-w-2xl mx-auto">
      <Link to="/notes" className="inline-flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 mb-10">
        <ArrowLeft size={15} /> All Notes
      </Link>

      <span className="block text-xs text-bone-500 tracking-wide">
        {new Date(note.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
      </span>
      <h1 className="font-display text-2xl sm:text-3xl text-bone-100 mt-3 mb-8 leading-tight">{note.title}</h1>

      <div className="space-y-5">
        {note.body.split('\n\n').map((para, i) => (
          <p key={i} className="text-bone-300 text-base leading-relaxed">{para}</p>
        ))}
      </div>
    </div>
  )
}
