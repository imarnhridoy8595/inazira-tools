import Link from 'next/link';
import {ArrowRight, Search, Image as ImageIcon, Music2, Video, FileText, Files, Calculator, Sparkles, Gauge, Star} from 'lucide-react';
import {hubs,featured,tools} from '../lib/data';

const hrefFor = t => `/${t.hub}/${t.slug}`;

const HUB_ICONS={
  'image-tools':ImageIcon,
  'audio-tools':Music2,
  'video-tools':Video,
  'pdf-tools':FileText,
  'document-tools':Files,
  'calculators-converters':Calculator,
  'ai-tools':Sparkles,
  'seo-tools':Gauge
};

const Card=({t,featured=false})=><Link className={'tool-card'+(featured?' featured-card':'')} href={hrefFor(t)}>
  <div className="tool-copy"><h3>{t.name}</h3><p>{t.desc}</p><span className="open">Open Tool <ArrowRight size={14}/></span></div>
</Link>;

export default function Home(){
 return <div className="home">
  <section className="home-hero">
    <h1>Useful tools, right when you need them</h1>
    <div className="hero-subline">FREE · FAST · BROWSER-BASED</div>
    <form className="search" action="/all-tools"><Search size={19}/><input name="q" placeholder="Search any tool..."/><button>Search</button></form>
  </section>

  <section className="featured-section">
    <div className="sect-head"><div><span className="eyebrow">QUICK ACCESS</span><h2>Popular & Useful Tools</h2></div><Link href="/all-tools">All Tools <ArrowRight size={15}/></Link></div>
    <div className="featured">{featured.slice(0,8).map(t=><Card t={t} featured key={hrefFor(t)}/>)}</div>
  </section>

  <section className="hub-section">
    <div className="sect-head"><div><span className="eyebrow">EXPLORE THE TOOLBOX</span><h2>Tool Hubs</h2><p className="section-sub">Choose a hub and find the tools for the job.</p></div><Link className="hub-all" href="/all-tools"><Star size={15}/> Browse Everything</Link></div>
    <div className="hubs">{hubs.map(h=>{const Icon=HUB_ICONS[h.slug]||Sparkles; return <Link href={'/'+h.slug} className={'hub-card '+h.color} key={h.slug}>
      <div className="hub-symbol"><Icon size={29}/></div>
      <div className="hub-copy"><div className="hub-name-row"><h3>{h.name}</h3><ArrowRight size={16}/></div><p>{h.desc}</p><b>{tools.filter(t=>t.hub===h.slug).length} tools</b></div>
    </Link>})}</div>
  </section>

  <section className="directory-preview">
    <div className="sect-head">
      <div>
        <span className="eyebrow">MORE TOOLS</span>
        <h2>Explore More</h2>
      </div>
      <Link href="/all-tools">View All Tools <ArrowRight size={15} /></Link>
    </div>
    <div className="mini-grid">
      {tools.slice(0,24).map(t => <Card t={t} key={hrefFor(t)} />)}
    </div>
    <div className="directory-actions">
      <Link className="hub-all directory-button" href="/all-tools">
        Open Directory <ArrowRight size={16} />
      </Link>
    </div>
  </section>

 </div>
}
