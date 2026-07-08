import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent-blue/10 bg-paper/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold font-display text-accent-ember">
              PROXERA
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm text-navy hover:text-accent-ember transition-colors">
              TOP
            </Link>
            <Link to="/about" className="text-sm text-navy hover:text-accent-ember transition-colors">
              ABOUT US
            </Link>
            <Link to="/service" className="text-sm text-navy hover:text-accent-ember transition-colors">
              SERVICE
            </Link>
            <Link to="/case-study" className="text-sm text-navy hover:text-accent-ember transition-colors">
              CASE STUDY
            </Link>
            <Link to="/media" className="text-sm text-navy hover:text-accent-ember transition-colors">
              MEDIA
            </Link>
          </nav>

          <Button asChild variant="default" className="ml-auto">
            <Link to="/contact">お問い合わせ</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
