'use client';

import Link from 'next/link';

export default function SignupPage() {
  return (
    <main className="container section">
      <h1>Signup</h1>
      <form className="card" style={{ maxWidth: 460 }}>
        <label>Full Name</label>
        <input required />
        <div style={{ height: 12 }} />
        <label>Email</label>
        <input type="email" required />
        <div style={{ height: 12 }} />
        <label>Password</label>
        <input type="password" required />
        <div style={{ height: 16 }} />
        <button className="btn btn-primary">Create account</button>
        <p>Already have an account? <Link href="/login">Login</Link></p>
      </form>
    </main>
  );
}
