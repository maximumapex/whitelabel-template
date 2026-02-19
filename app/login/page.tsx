'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/app/auth.php/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Partner-Key': process.env.NEXT_PUBLIC_API_KEY || ''
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }

      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) {
      setError('Ein Fehler ist aufgetreten');
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Link href="/" style={{ fontSize: '24px', fontWeight: 700 }}>
            <span style={{ color: 'var(--primary)' }}>◈</span> Trading Journal
          </Link>
        </div>

        <div className="card">
          <div className="card-body">
            <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>Willkommen zurück</h1>
            <p style={{ color: '#888', marginBottom: '32px' }}>Melde dich in deinem Account an</p>

            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>E-Mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="deine@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Passwort</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-white"
                disabled={loading}
                style={{ width: '100%', marginTop: '8px' }}
              >
                {loading ? 'Wird angemeldet...' : 'Anmelden'}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '24px', color: '#888', fontSize: '14px' }}>
              Noch kein Account? <Link href="/register" style={{ color: 'var(--primary)' }}>Jetzt registrieren</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
