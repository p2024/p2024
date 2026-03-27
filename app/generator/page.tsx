'use client';

import { FormEvent, useState } from 'react';
import { jsPDF } from 'jspdf';

export default function GeneratorPage() {
  const [docType, setDocType] = useState('Legal Notice');
  const [form, setForm] = useState({ fullName: '', address: '', details: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    const res = await fetch('/api/generate-document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ docType, input: form })
    });
    const data = await res.json();
    setResult(data.document || 'Could not generate document.');
    setLoading(false);
  };

  const downloadPdf = () => {
    if (!result) return;
    const pdf = new jsPDF();
    pdf.setFont('helvetica', 'normal');
    const lines = pdf.splitTextToSize(result, 180);
    pdf.text(lines, 15, 20);
    pdf.save(`${docType.replace(/\s+/g, '_').toLowerCase()}.pdf`);
  };

  return (
    <main className="container section">
      <h1>AI Legal Document Generator</h1>
      <div className="grid-3" style={{ gridTemplateColumns: '1.2fr 1fr 1fr' }}>
        <form onSubmit={submit} className="card" style={{ gridColumn: 'span 2' }}>
          <label>Document Type</label>
          <select value={docType} onChange={(e) => setDocType(e.target.value)}>
            <option>Legal Notice</option><option>Rent Agreement</option><option>Affidavit</option><option>Complaint Letter</option>
          </select>
          <div style={{ height: 12 }} />
          <label>Full Name</label>
          <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <div style={{ height: 12 }} />
          <label>Address</label>
          <input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <div style={{ height: 12 }} />
          <label>Case Details</label>
          <textarea required rows={5} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} />
          <div style={{ height: 16 }} />
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Generating…' : 'Generate Document'}</button>
        </form>

        <aside className="card">
          <h3>Output</h3>
          {loading ? <p className="typing"><span /><span /><span /></p> : <pre style={{ whiteSpace: 'pre-wrap' }}>{result || 'Generated draft appears here.'}</pre>}
          <button className="btn btn-outline" onClick={downloadPdf} style={{ marginTop: 12 }}>Download PDF</button>
        </aside>
      </div>
    </main>
  );
}
