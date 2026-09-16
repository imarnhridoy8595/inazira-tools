'use client';
import Link from 'next/link';
import { Home, Image as ImageIcon, Music2, Video, FileText, Files, Calculator, Sparkles, Gauge, Menu, Info, Mail } from 'lucide-react';
import { hubs } from '../lib/data';

const icons = {
  'image-tools': ImageIcon,
  'audio-tools': Music2,
  'video-tools': Video,
  'pdf-tools': FileText,
  'document-tools': Files,
  'calculators-converters': Calculator,
  'ai-tools': Sparkles,
  'seo-tools': Gauge
};

export default function Header() {
  return (
    <header className="header">
      <div className="header-in">
        <Link href="/" className="brand" aria-label="INAZIRA Tools home">
          <img src="/inazira-logo.png" alt="INAZIRA logo" className="brand-logo" />
          <span className="brand-text"><b>INAZIRA TOOLS</b><small>Knowledge · Skills · Attitude</small></span>
        </Link>

        <nav>
          <Link href="/" className="nav-home"><span className="nav-home-icon"><Home size={18} /></span>Home</Link>
          {hubs.map(h => {
            const Icon = icons[h.slug] || Sparkles;
            return <Link key={h.slug} href={'/' + h.slug} className="nav-tool"><span className={'nav-icon ' + h.color}><Icon size={19} /></span>{h.nav}</Link>;
          })}
          <Link href="/all-tools" className="nav-all">All Tools</Link>
        </nav>

        <details className="menu-wrap">
          <summary aria-label="Open more navigation"><Menu size={23} /></summary>
          <div className="menu-panel">
            <Link href="/about"><Info size={16} /> About</Link>
            <Link href="/contact"><Mail size={16} /> Contact</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
