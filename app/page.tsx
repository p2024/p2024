import Link from 'next/link';

const features = [
  ['Legal Docs', 'Generate notices, agreements, affidavits and letters in minutes.'],
  ['AI Chat', 'Ask legal questions and get simplified Indian-law-oriented responses.'],
  ['Templates', 'Use ready-made legal templates with quick previews.'],
  ['Fast Service', 'Minimal form input + polished output + export as PDF instantly.']
];

const faqs = [
  ['Is this legal advice?', 'No. Outputs are informational drafts. You should consult a licensed lawyer for final legal action.'],
  ['Which documents can I generate?', 'Legal Notice, Rent Agreement, Affidavit and Complaint Letter are supported currently.'],
  ['Can I download as PDF?', 'Yes, generated documents include one-click PDF download support.']
];

export default function HomePage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="card" style={{ padding: '3rem', background: 'linear-gradient(135deg,#ffffff,#f2f7ff)' }}>
            <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', margin: 0 }}>Your AI Legal Assistant</h1>
            <p style={{ fontSize: '1.1rem', maxWidth: 760 }}>
              Draft legal documents, ask legal questions, and access trusted templates with an AI-powered legal platform designed for speed and simplicity.
            </p>
            <div style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap' }}>
              <Link href="/signup" className="btn btn-primary">Get Started</Link>
              <Link href="/generator" className="btn btn-outline">Generate Document</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Powerful Legal Features</h2>
          <div className="grid-4">
            {features.map(([title, text]) => (
              <article key={title} className="card"><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#eef3ff' }}>
        <div className="container">
          <h2>What Users Say</h2>
          <div className="grid-3">
            {[1, 2, 3].map((n) => (
              <article key={n} className="card">
                <p>“LexAssist helped me create a legal notice in 10 minutes. The structure was highly professional.”</p>
                <strong>Verified User {n}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>FAQ</h2>
          <div className="grid-3">
            {faqs.map(([q, a]) => (
              <article key={q} className="card"><h4>{q}</h4><p>{a}</p></article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
