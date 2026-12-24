import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb, ShieldCheck, Compass, Sparkles } from 'lucide-react';
import { getHub, hubs, tools } from '../../../lib/data';
import ToolClient from '../../../components/ToolClient';

function ToolSidebar({ title, items, side }) {
  return (
    <aside className={`tool-sidebar ${side || ''}`}>
      <div className="sidebar-kicker"><Sparkles size={14} /> {side === 'left' ? 'DISCOVER' : 'RECOMMENDED'}</div>
      <h3>{title}</h3>
      <div className="sidebar-list">
        {items.map(item => (
          <Link href={'/' + item.hub + '/' + item.slug} key={item.slug} className="sidebar-tool">
            <span>{item.name}</span><ArrowRight size={14} />
          </Link>
        ))}
      </div>
    </aside>
  );
}

function ToolArticle({ tool, hub }) {
  return (
    <article className="tool-article">
      <div className="article-kicker"><BookOpen size={16} /> INAZIRA GUIDE</div>
      <h2>How to use {tool.name}</h2>
      <p className="article-lead">{tool.name} is part of the {hub.name} collection at INAZIRA Tools. This guide explains the purpose of the tool, a simple workflow for using it, and a few practical points to keep in mind.</p>
      <div className="article-grid">
        <section className="article-panel"><h3><CheckCircle2 size={18} /> What this tool does</h3><p>{tool.desc} Use the workspace above to try the tool directly in your browser whenever the required browser features are supported.</p></section>
        <section className="article-panel"><h3><Lightbulb size={18} /> How to use it</h3><ol><li>Read the instructions shown inside the tool.</li><li>Enter information or upload a file only when requested.</li><li>Review the result before saving, copying, or downloading it.</li></ol></section>
        <section className="article-panel"><h3><ShieldCheck size={18} /> Helpful tips</h3><ul><li>Use clear, correctly formatted input for more reliable results.</li><li>Keep a backup of important original files.</li><li>Do not enter confidential information unless you trust the tool and understand its processing behavior.</li></ul></section>
      </div>
      <section className="article-faq"><h3>Frequently asked questions</h3><h4>Is {tool.name} free?</h4><p>The INAZIRA directory is designed to provide browser-based utilities. Any third-party service, usage limit, or browser restriction is determined by the individual tool.</p><h4>Do I need to install software?</h4><p>Most tools are presented for use in a modern browser. Your browser may still require permission to access files, audio, video, or other device features.</p><h4>Where can I find similar tools?</h4><p>Explore the <Link href={'/' + hub.slug}>{hub.name}</Link> hub for related tools and alternatives.</p></section>
    </article>
  );
}

function ExploreMore({ tool, hub }) {
  const related = tools.filter(t => t.hub === hub.slug && t.slug !== tool.slug).slice(0, 4);
  return <section className="explore-more"><div className="explore-head"><div><div className="article-kicker"><Compass size={16} /> EXPLORE MORE</div><h2>More tools you may find useful</h2><p>Discover related tools and continue exploring INAZIRA Tools.</p></div><Link className="explore-all" href={'/' + hub.slug}>View {hub.name} <ArrowRight size={15} /></Link></div><div className="explore-grid">{related.map(item => <Link className="explore-card" href={'/' + item.hub + '/' + item.slug} key={item.slug}><div><h3>{item.name}</h3><p>{item.desc}</p></div><ArrowRight size={17} /></Link>)}</div></section>;
}

export default async function ToolPage({ params }) {
  const { hub, tool } = await params;
  const h = getHub(hub);
  const t = tools.find(x => x.hub === hub && x.slug === tool);
  if (!h || !t) notFound();
  const sameHub = tools.filter(x => x.hub === hub && x.slug !== tool).slice(0, 5);
  const otherHubs = hubs.filter(x => x.slug !== hub).slice(0, 5).map(x => ({ ...x, slug: x.slug, hub: x.slug }));
  return <>
    <div className="tool-page-layout">
      <ToolSidebar title="Related tools" items={sameHub} side="left" />
      <main className="tool-main-column">
        <div className="workspace"><Link href={'/' + hub} className="back"><ArrowLeft size={16} /> {h.name}</Link><div className="work-box"><ToolClient tool={t} /></div></div>
        <ToolArticle tool={t} hub={h} />
        <ExploreMore tool={t} hub={h} />
      </main>
      <ToolSidebar title="Explore hubs" items={otherHubs} side="right" />
    </div>
  </>;
}

export async function generateMetadata({ params }) {
  const { hub, tool } = await params;
  const t = tools.find(x => x.hub === hub && x.slug === tool);
  if (!t) return { title: 'Tool not found' };
  return {
    title: `${t.name} — Free Online Tool`,
    description: t.desc,
    alternates: { canonical: `/${hub}/${tool}` },
    openGraph: { title: `${t.name} — Free Online Tool`, description: t.desc, url: `/${hub}/${tool}`, type: 'website' }
  };
}
