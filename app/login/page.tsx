'use client';

import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="container section">
      <h1>Login</h1>
      <form className="card" style={{ maxWidth: 460 }}>
        <label>Email</label>
        <input type="email" required />
        <div style={{ height: 12 }} />
        <label>Password</label>
        <input type="password" required />
        <div style={{ height: 16 }} />
        <button className="btn btn-primary">Login</button>
        <p>New user? <Link href="/signup">Create account</Link></p>
      </form>
    </main>
  );
}
