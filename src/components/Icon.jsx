import {
  FileCheck,
  Truck,
  Ship,
  Plane,
  Network,
  Award,
  ShieldCheck,
  Clock,
  Globe2,
  Headset,
  PackageCheck,
  TrendingUp,
} from 'lucide-react'

// Mappe un nom d'icône (string venant des données) vers le composant lucide.
const map = {
  FileCheck,
  Truck,
  Ship,
  Plane,
  Network,
  Award,
  ShieldCheck,
  Clock,
  Globe2,
  Headset,
  PackageCheck,
  TrendingUp,
}

export default function Icon({ name, ...props }) {
  const Cmp = map[name] || Network
  return <Cmp {...props} />
}
