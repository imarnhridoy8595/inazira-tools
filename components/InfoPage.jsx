import Link from 'next/link';

export default function InfoPage({eyebrow, title, intro, children}) {
  return <main className="simple-page"><article className="simple-card">
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    <p className="simple-lead">{intro}</p>
    {children}
    <p><Link href="/">← Back to INAZIRA Tools</Link></p>
  </article></main>;
}
