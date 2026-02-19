'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface PartnerData {
  name: string;
  email: string;
  plan: string;
  branding: {
    name: string;
    logo_url?: string;
    primary_color: string;
    accent_color: string;
  };
  stats: {
    total_users: number;
    pro_users: number;
    active_users: number;
    total_trades: number;
  };
}

export default function AdminPage() {
  const router = useRouter();
  const [partner, setPartner] = useState<PartnerData | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  
  // Branding form
  const [brandName, setBrandName] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#6366f1');
  const [accentColor, setAccentColor] = useState('#22c55e');
  
  // Stripe form
  const [stripePublishable, setStripePublishable] = useState('');
  const [stripeSecret, setStripeSecret] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('partner_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    loadPartnerData(token);
  }, []);

  const loadPartnerData = async (token: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner-auth.php/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (data.error) {
        localStorage.removeItem('partner_token');
        router.push('/admin/login');
        return;
      }
      
      setPartner(data.partner);
      setBrandName(data.partner.branding?.name || data.partner.name);
      setPrimaryColor(data.partner.branding?.primary_color || '#6366f1');
      setAccentColor(data.partner.branding?.accent_color || '#22c55e');
      setLoading(false);
    } catch (err) {
      router.push('/admin/login');
    }
  };

  const saveBranding = async () => {
    const token = localStorage.getItem('partner_token');
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner-settings.php/branding`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        name: brandName,
        primary_color: primaryColor,
        accent_color: accentColor
      })
    });
    const data = await res.json();
    if (data.success) {
      alert('Branding gespeichert!');
    } else {
      alert('Fehler: ' + data.error);
    }
  };

  const saveStripe = async () => {
    const token = localStorage.getItem('partner_token');
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner-settings.php/stripe`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        publishable_key: stripePublishable,
        secret_key: stripeSecret
      })
    });
    const data = await res.json();
    if (data.success) {
      alert('Stripe verbunden!');
    } else {
      alert('Fehler: ' + data.error);
    }
  };

  if (loading) {
    return <div style={{ padding: '100px', textAlign: 'center' }}>Lade...</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        background: '#111',
        borderRight: '1px solid #222',
        padding: '24px 0',
        position: 'fixed',
        height: '100vh'
      }}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #222' }}>
          <div style={{ fontSize: '12px', color: '#888' }}>ADMIN</div>
          <div style={{ fontSize: '18px', fontWeight: 600 }}>{partner?.branding?.name || partner?.name}</div>
        </div>
        
        <nav style={{ padding: '16px 0' }}>
          {[
            { id: 'dashboard', icon: '📊', label: 'Dashboard' },
            { id: 'branding', icon: '🎨', label: 'Branding' },
            { id: 'payment', icon: '💳', label: 'Payment' },
            { id: 'users', icon: '👥', label: 'Nutzer' },
            { id: 'analytics', icon: '📈', label: 'Analytics' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: '100%',
                padding: '12px 20px',
                background: activeTab === item.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                border: 'none',
                borderLeft: activeTab === item.id ? '2px solid var(--primary)' : '2px solid transparent',
                color: activeTab === item.id ? '#fff' : '#888',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '14px'
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ position: 'absolute', bottom: '24px', left: '20px', right: '20px' }}>
          <Link href="/" className="btn btn-outline" style={{ width: '100%' }}>
            Zur Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: '260px', padding: '32px' }}>
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            <h1 style={{ marginBottom: '32px' }}>Dashboard</h1>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '32px'
            }}>
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ color: '#888', fontSize: '13px' }}>Gesamt Nutzer</div>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>{partner?.stats?.total_users || 0}</div>
              </div>
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ color: '#888', fontSize: '13px' }}>Pro Nutzer</div>
                <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--accent)' }}>{partner?.stats?.pro_users || 0}</div>
              </div>
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ color: '#888', fontSize: '13px' }}>Aktiv (7 Tage)</div>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>{partner?.stats?.active_users || 0}</div>
              </div>
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ color: '#888', fontSize: '13px' }}>Trades</div>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>{partner?.stats?.total_trades || 0}</div>
              </div>
            </div>
            <div className="card">
              <div className="card-header">Plan: {partner?.plan?.toUpperCase()}</div>
              <div className="card-body">
                <p>Nutzer-Limit: {partner?.plan === 'scale' ? 500 : 100}</p>
              </div>
            </div>
          </>
        )}

        {/* Branding Tab */}
        {activeTab === 'branding' && (
          <>
            <h1 style={{ marginBottom: '32px' }}>Branding</h1>
            <div className="card">
              <div className="card-body">
                <div className="form-group">
                  <label>Plattform-Name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={e => setBrandName(e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group">
                    <label>Primärfarbe</label>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={e => setPrimaryColor(e.target.value)}
                        style={{ width: '50px', height: '50px', padding: 0, border: 'none', cursor: 'pointer' }}
                      />
                      <code style={{ background: '#222', padding: '8px 12px', borderRadius: '6px' }}>{primaryColor}</code>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Akzentfarbe</label>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={accentColor}
                        onChange={e => setAccentColor(e.target.value)}
                        style={{ width: '50px', height: '50px', padding: 0, border: 'none', cursor: 'pointer' }}
                      />
                      <code style={{ background: '#222', padding: '8px 12px', borderRadius: '6px' }}>{accentColor}</code>
                    </div>
                  </div>
                </div>
                <button className="btn btn-white" onClick={saveBranding} style={{ marginTop: '20px' }}>
                  Speichern
                </button>
              </div>
            </div>
          </>
        )}

        {/* Payment Tab */}
        {activeTab === 'payment' && (
          <>
            <h1 style={{ marginBottom: '32px' }}>Payment</h1>
            <div style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.1))',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <h3 style={{ marginBottom: '8px' }}>Eigenes Payment Gateway</h3>
              <p style={{ color: '#888' }}>
                Verbinde deinen Stripe Account und erhalte 100% der Zahlungen deiner Nutzer direkt.
              </p>
            </div>
            <div className="card">
              <div className="card-header">Stripe Integration</div>
              <div className="card-body">
                <div className="form-group">
                  <label>Stripe Publishable Key</label>
                  <input
                    type="text"
                    value={stripePublishable}
                    onChange={e => setStripePublishable(e.target.value)}
                    placeholder="pk_live_..."
                  />
                </div>
                <div className="form-group">
                  <label>Stripe Secret Key</label>
                  <input
                    type="password"
                    value={stripeSecret}
                    onChange={e => setStripeSecret(e.target.value)}
                    placeholder="sk_live_..."
                  />
                </div>
                <button className="btn btn-white" onClick={saveStripe}>
                  Verbinden
                </button>
              </div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            <h1 style={{ marginBottom: '32px' }}>Nutzer</h1>
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '60px' }}>
                <p style={{ color: '#888' }}>Nutzer-Liste wird hier angezeigt</p>
              </div>
            </div>
          </>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <>
            <h1 style={{ marginBottom: '32px' }}>Analytics</h1>
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '60px' }}>
                <p style={{ color: '#888' }}>Analytics werden hier angezeigt</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
