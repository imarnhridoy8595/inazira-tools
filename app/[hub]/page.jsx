import Link from 'next/link';import {notFound} from 'next/navigation';import {Search,ArrowRight} from 'lucide-react';import {hubs,tools,getHub} from '../../lib/data';
const hrefFor = t => `/${t.hub}/${t.slug}`;
export default async function Hub({params,searchParams}){const {hub}=await params;const h=getHub(hub);if(!h)notFound();const p=await searchParams;const q=(p?.q||'').toLowerCase();const list=tools.filter(t=>t.hub===hub&&(!q||`${t.name} ${t.desc}`.toLowerCase().includes(q)));return <div className="hub-layout"><aside className="info"><h2>How to Use the {h.name} Hub?</h2><ol><li>This hub contains {tools.filter(t=>t.hub===hub).length} tools.</li><li>Select a tool based on your needs.</li><li>Scroll or search to find a tool.</li><li>Open a tool for its dedicated workspace.</li></ol><h3>Tools Included:</h3><ol>{list.map(t=><li key={hrefFor(t)}><Link href={hrefFor(t)}>{t.name}</Link></li>)}</ol><h3>Other Hubs:</h3>{hubs.filter(x=>x.slug!==hub).map(x=><Link className="related" href={'/'+x.slug} key={x.slug}>{x.name}</Link>)}</aside><main className="hub-main"><div className="hub-title"><span className="eyebrow">INAZIRA</span><h1>{h.name}</h1><p>{h.desc}</p></div><form className="hub-search"><Search size={17}/><input name="q" defaultValue={q} placeholder={`Search ${h.name.toLowerCase()}...`}/></form><div className="count">{list.length} TOOLS</div><div className="dark-grid">{list.map(t=><Card t={t} key={hrefFor(t)}/>)}</div><div className="hub-foot">© 2026 INAZIRA. All Rights Reserved.</div></main><aside className="faq"><h2>Frequently Asked Questions:</h2><h3>Are these tools free?</h3><p>Tool availability and usage details are shown on individual tool pages.</p><h3>Do I need to sign up?</h3><p>The directory itself requires no account.</p><h3>Is my content uploaded?</h3><p>Check each individual tool for its processing and privacy details.</p><h2>Related Tools:</h2>{tools.filter(t=>t.hub!==hub).slice(0,6).map(t=><Link className="related" href={hrefFor(t)} key={hrefFor(t)}>{t.name}</Link>)}</aside></div>}
function Card({t}){return <Link className="tool-card" href={hrefFor(t)}><div><h3>{t.name}</h3><p>{t.desc}</p><span className="open">Open Tool <ArrowRight size={13}/></span></div></Link>}

export async function generateMetadata({params}){
  const {hub}=await params;
  const h=getHub(hub);
  if(!h)return {title:'Not found'};
  const n=tools.filter(t=>t.hub===hub).length;
  return {
    title:`${h.name} — Free Online Tools`,
    description:`${h.desc} Browse ${n} free online tools.`,
    alternates:{canonical:`/${hub}`}
  };
}
