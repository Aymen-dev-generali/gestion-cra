import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await signIn(email, password);
    if (error) setError('Email ou mot de passe incorrect');
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <div style={styles.logo}>W</div>
          <h1 style={styles.brand}>WAYS2SAFE</h1>
          <p style={styles.tagline}>Plateforme de gestion des CRA<br />et des consultants</p>
          <div style={styles.features}>
            {['Suivi des activités en temps réel', 'Rappels automatiques par email', 'Récapitulatif mensuel de facturation'].map(f => (
              <div key={f} style={styles.feature}>
                <span style={styles.featureCheck}>✓</span> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>Connexion</h2>
          <p style={styles.subtitle}>Accédez à votre espace manager</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Adresse email</label>
              <input style={styles.input} type="email" placeholder="vous@ways2safe.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Mot de passe</label>
              <input style={styles.input} type="password" placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && (
              <div style={styles.errorBox}>
                <span>⚠</span> {error}
              </div>
            )}
            <button style={loading ? styles.btnLoading : styles.btn} type="submit" disabled={loading}>
              {loading ? 'Connexion en cours...' : 'Se connecter →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { display: 'flex', minHeight: '100vh' },

  left: {
    flex: 1, background: 'linear-gradient(145deg, #1E40AF, #2563EB, #3B82F6)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem',
  },
  leftContent: { color: '#fff', maxWidth: '400px' },
  logo: {
    width: '60px', height: '60px', background: 'rgba(255,255,255,0.2)',
    borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.5rem',
    backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)',
  },
  brand: { fontSize: '2rem', fontWeight: '800', letterSpacing: '-1px', marginBottom: '0.5rem' },
  tagline: { fontSize: '1.1rem', opacity: 0.85, lineHeight: '1.6', marginBottom: '2rem' },
  features: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  feature: { display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem', opacity: 0.9 },
  featureCheck: { width: '22px', height: '22px', background: 'rgba(255,255,255,0.25)', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', flexShrink: 0 },

  right: {
    width: '480px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#F8FAFC', padding: '2rem',
  },
  card: { width: '100%', maxWidth: '380px' },
  title: { fontSize: '1.75rem', color: '#0F172A', marginBottom: '0.4rem' },
  subtitle: { color: '#64748B', marginBottom: '2rem', fontSize: '0.95rem' },

  form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.875rem', fontWeight: '600', color: '#374151' },
  input: {
    padding: '0.75rem 1rem', borderRadius: '10px',
    border: '1.5px solid #E2E8F0', background: '#FFFFFF',
    color: '#1E293B', fontSize: '0.95rem', outline: 'none',
    transition: 'border-color 0.15s',
  },
  btn: {
    padding: '0.85rem', borderRadius: '10px', marginTop: '0.5rem',
    background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
    color: '#fff', border: 'none', fontSize: '1rem', fontWeight: '600',
    cursor: 'pointer', boxShadow: '0 4px 14px rgba(37,99,235,0.35)',
    transition: 'opacity 0.15s',
  },
  btnLoading: {
    padding: '0.85rem', borderRadius: '10px', marginTop: '0.5rem',
    background: '#93C5FD', color: '#fff', border: 'none',
    fontSize: '1rem', fontWeight: '600', cursor: 'not-allowed',
  },
  errorBox: {
    background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px',
    padding: '0.75rem 1rem', color: '#DC2626', fontSize: '0.875rem',
    display: 'flex', alignItems: 'center', gap: '0.5rem',
  },
};
