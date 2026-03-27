const templates = [
  { name: 'Employment Agreement', description: 'Basic employee hiring agreement template.' },
  { name: 'NDA Template', description: 'Non-disclosure agreement for business discussions.' },
  { name: 'Tenant Eviction Notice', description: 'Landlord notice template with standard clauses.' },
  { name: 'Consumer Complaint', description: 'Complaint letter format for consumer disputes.' }
];

export default function TemplatesPage() {
  return (
    <main className="container section">
      <h1>Legal Templates</h1>
      <div className="grid-3">
        {templates.map((t) => (
          <article className="card" key={t.name}>
            <h3>{t.name}</h3>
            <p>{t.description}</p>
            <div style={{ display: 'flex', gap: '.6rem' }}>
              <button className="btn btn-outline">Preview</button>
              <button className="btn btn-primary">Download</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
