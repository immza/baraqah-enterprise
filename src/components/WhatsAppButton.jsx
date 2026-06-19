import { MessageCircle } from 'lucide-react'
import siteConfig from '../data/siteConfig'

export default function WhatsAppButton() {
  const waLink = `https://wa.me/${siteConfig.whatsappNumber}`

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Baraqah Enterprise on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-sage-500 hover:bg-sage-400 text-bone-100 rounded-full shadow-lg shadow-black/40 px-4 py-3 transition-colors"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline text-sm font-body">WhatsApp Us</span>
    </a>
  )
}
