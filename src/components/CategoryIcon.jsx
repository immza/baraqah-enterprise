import {
  Droplet,
  CircleDot,
  LandPlot,
  FlaskConical,
  Sparkle,
  Flower2,
} from 'lucide-react'

const iconMap = {
  Droplet,
  CircleDot,
  LandPlot,
  FlaskConical,
  Sparkle,
  Flower2,
}

export default function CategoryIcon({ name, className = '' }) {
  const Icon = iconMap[name] || Sparkle
  return <Icon className={className} strokeWidth={1.5} />
}
