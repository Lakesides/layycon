import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark" href="#home">Hencrypt<span>.</span></a>
      <span className="footer-note">Build. Learn. Explore.</span>
      <a className="footer-link" href="https://x.com/layycon" target="_blank" rel="noreferrer">X / @layycon <ArrowUpRight size={14} /></a>
      <span className="copyright">© {new Date().getFullYear()} layycon</span>
    </footer>
  );
}
