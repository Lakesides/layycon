import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Connect', href: '#connect' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="layycon home">Hencrypt<span>.</span></a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={`navigation ${menuOpen ? 'navigation-open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
        ))}
        <a className="nav-social" href="https://x.com/layycon" target="_blank" rel="noreferrer">
          Find me on X <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}
