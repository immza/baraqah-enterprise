import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.jpg'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/notes', label: 'Notes' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors hover:text-gold-300 ${
      isActive ? 'text-gold-400' : 'text-bone-300'
    }`

  return (
    <header className="sticky top-0 z-50 bg-ink-950/90 backdrop-blur border-b border-gold-900/40">
      <div className="container-page flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <img src={logo} alt="Baraqah Enterprise logo" className="h-12 w-12 rounded-full object-cover ring-1 ring-gold-500/40" />
          <span className="font-display text-bone-100 tracking-[0.15em] text-base sm:text-lg leading-none">
            BARAQAH
            <span className="block text-[0.55rem] tracking-[0.4em] text-gold-400 mt-1">ENTERPRISE</span>
          </span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden text-bone-100"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gold-900/40 bg-ink-950 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
