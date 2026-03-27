import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#081738', color: '#d4ddff', marginTop: '4rem' }}>
      <div className="container" style={{ padding: '2.2rem 0', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
        <div>
          <h3 style={{ color: 'white' }}>LexAssist AI</h3>
          <p>AI-powered legal document drafting and guidance platform for Indian users.</p>
        </div>
        <div>
          <h4>Platform</h4>
          <p><Link href="/generator">Document Generator</Link></p>
          <p><Link href="/chat">AI Legal Chat</Link></p>
        </div>
        <div>
          <h4>Company</h4>
          <p><Link href="/pricing">Pricing</Link></p>
          <p><Link href="/contact">Contact</Link></p>
        </div>
      </div>
    </footer>
  );
}
