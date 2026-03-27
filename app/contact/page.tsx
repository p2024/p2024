'use client';

import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="container section">
      <h1>Contact Us</h1>
      <form className="card" onSubmit={submit} style={{ maxWidth: 620 }}>
        <label>Name</label>
        <input required />
        <div style={{ height: 12 }} />
        <label>Email</label>
        <input required type="email" />
        <div style={{ height: 12 }} />
        <label>Message</label>
        <textarea required rows={6} />
        <div style={{ height: 16 }} />
        <button className="btn btn-primary">Submit</button>
        {sent && <p>Thanks! Your message has been received.</p>}
      </form>
    </main>
  );
}
