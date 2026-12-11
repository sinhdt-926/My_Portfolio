import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'trang-chu', label: 'Trang chủ' },
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'lien-he', label: 'Liên hệ' },
];

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`x-topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="x-wrap x-topbar-inner">
        <a href="#trang-chu" className="x-brand" onClick={() => setMenuOpen(false)}>
          <span className="x-brand-name">{PORTFOLIO_DATA.profile.shortName}</span>
          <span className="x-brand-sub">PORTFOLIO</span>
        </a>

        <nav className="x-nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`x-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#lien-he" className="x-btn x-btn-hand x-topbar-cta">
          Liên hệ ngay <ArrowRight size={16} />
        </a>

        <button
          type="button"
          className={`x-burger ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mở menu điều hướng"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`x-mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`x-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#lien-he"
          className="x-btn x-btn-red x-btn-hand"
          onClick={() => setMenuOpen(false)}
        >
          Liên hệ ngay <ArrowRight size={16} />
        </a>
      </div>
    </header>
  );
}
