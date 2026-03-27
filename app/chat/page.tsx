'use client';

import { FormEvent, useState } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input;
    setInput('');
    setMessages((m) => [...m, { role: 'user', content: text }]);
    setLoading(true);

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    setMessages((m) => [...m, { role: 'assistant', content: data.answer || 'No response available.' }]);
    setLoading(false);
  };

  return (
    <main className="container section">
      <h1>AI Legal Chat Assistant</h1>
      <div className="card" style={{ height: '65vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflow: 'auto', paddingBottom: 12 }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '78%', background: msg.role === 'user' ? '#1a4ed8' : '#eef3ff', color: msg.role === 'user' ? 'white' : '#10224f', padding: '.8rem', borderRadius: 14, margin: '.3rem 0' }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && <div className="typing"><span /><span /><span /></div>}
        </div>
        <form onSubmit={send} style={{ display: 'flex', gap: '.5rem' }}>
          <input placeholder="Ask your legal question..." value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="btn btn-primary">Send</button>
        </form>
      </div>
    </main>
  );
}
