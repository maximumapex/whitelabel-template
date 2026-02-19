'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Branding {
  name: string;
  logo_url?: string;
  primary_color: string;
  accent_color: string;
}

export default function Home() {
  const [branding, setBranding] = useState<Branding>({
    name: 'Trading Journal',
    primary_color: '#6366f1',
    accent_color: '#22c55e'
  });

  useEffect(() => {
    // Load branding from API
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner-settings.php`, {
      headers: { 'X-Partner-Key': process.env.NEXT_PUBLIC_API_KEY || '' }
    })
      .then(res => res.json())
      .then(data => {
        if (data.settings?.branding) {
          setBranding(data.settings.branding);
          // Apply colors as CSS variables
          document.documentElement.style.setProperty('--primary', data.settings.branding.primary_color);
          document.documentElement.style.setProperty('--accent', data.settings.branding.accent_color);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main>
      {/* Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '16px 24px',
        background: 'rgba(10, 10, 10, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid #222',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: 700 }}>
          {branding.logo_url ? (
            <img src={branding.logo_url} alt="" style={{ height: '32px' }} />
          ) : (
            <span style={{ color: branding.primary_color }}>◈</span>
          )}
          {branding.name}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/login" className="btn btn-outline">Anmelden</Link>
          <Link href="/register" className="btn btn-white">Kostenlos starten</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '120px 24px 80px'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '24px'
          }}>
            Werde ein besserer Trader mit{' '}
            <span style={{ color: branding.primary_color }}>{branding.name}</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#888',
            marginBottom: '40px',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Professionelles Trading Journal mit Analytics, Market Replay und KI-gestützten Insights.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" className="btn btn-white" style={{ padding: '16px 32px', fontSize: '16px' }}>
              Jetzt kostenlos starten
            </Link>
            <Link href="#features" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '16px' }}>
              Features entdecken
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '80px 24px', background: '#111' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '60px' }}>
            Alles was du brauchst
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {[
              { icon: '📊', title: 'Trading Journal', desc: 'Erfasse jeden Trade mit Details, Screenshots und Notizen.' },
              { icon: '📈', title: 'Performance Analytics', desc: 'Win-Rate, Profit Factor, Drawdown und mehr auf einen Blick.' },
              { icon: '🎬', title: 'Market Replay', desc: 'Trainiere mit historischen Daten und übe deine Strategie.' },
              { icon: '🤖', title: 'KI-Insights', desc: 'Erhalte personalisierte Verbesserungsvorschläge.' },
              { icon: '📅', title: 'Trade-Kalender', desc: 'Visualisiere deine Performance über Zeit.' },
              { icon: '🏷️', title: 'Tag-System', desc: 'Kategorisiere und analysiere nach Setup-Typen.' },
            ].map((f, i) => (
              <div key={i} className="card" style={{ padding: '32px' }}>
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ color: '#888', fontSize: '14px' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>
          Bereit loszulegen?
        </h2>
        <p style={{ color: '#888', marginBottom: '40px', fontSize: '1.1rem' }}>
          Starte noch heute und verbessere dein Trading.
        </p>
        <Link href="/register" className="btn btn-white" style={{ padding: '16px 40px', fontSize: '16px' }}>
          Kostenlos registrieren
        </Link>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 24px',
        borderTop: '1px solid #222',
        textAlign: 'center',
        color: '#666',
        fontSize: '14px'
      }}>
        © {new Date().getFullYear()} {branding.name}. Alle Rechte vorbehalten.
      </footer>
    </main>
  );
}
