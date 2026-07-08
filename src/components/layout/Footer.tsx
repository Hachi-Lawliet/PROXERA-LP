import { Link } from 'react-router-dom'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-accent-blue/10 bg-navy text-paper py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-display text-lg text-accent-ember mb-4">PROXERA</h3>
            <p className="text-sm text-paper/70">
              個人と組織の可能性を解き放ち、選べる未来を増やす。
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">サイト</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-paper/70 hover:text-paper transition-colors">
                  トップ
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-paper/70 hover:text-paper transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service" className="text-paper/70 hover:text-paper transition-colors">
                  Service
                </Link>
              </li>
              <li>
                <Link to="/case-study" className="text-paper/70 hover:text-paper transition-colors">
                  Case Study
                </Link>
              </li>
              <li>
                <Link to="/media" className="text-paper/70 hover:text-paper transition-colors">
                  Media
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-paper/70 hover:text-paper transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">会社情報</h4>
            <ul className="space-y-2 text-sm text-paper/70">
              <li>株式会社PROXERA</li>
              <li>〒107-0061</li>
              <li>東京都港区北青山一丁目3番1号</li>
              <li>アールキューブ青山3階</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">SNS</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/70 hover:text-paper transition-colors"
                >
                  X（Twitter）
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-paper/10 pt-8">
          <p className="text-sm text-paper/50 text-center">
            © {currentYear} PROXERA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
