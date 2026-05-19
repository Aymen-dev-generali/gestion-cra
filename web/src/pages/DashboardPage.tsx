import { useEffect, useState } from 'react';
import api from '../api';

interface DashboardData {
  activeConsultants: number;
  activeClients: number;
  activeMissions: number;
  craSubmittedThisWeek: number;
  pendingCRAThisWeek: number;
  currentWeek: string;
}

const STATS = [
  { key: 'activeConsultants', label: 'Consultants actifs', icon: '👤', color: '#2563EB', bg: '#EFF6FF' },
  { key: 'activeClients', label: 'Clients actifs', icon: '🏢', color: '#059669', bg: '#ECFDF5' },
  { key: 'activeMissions', label: 'Missions en cours', icon: '📋', color: '#7C3AED', bg: '#F5F3FF' },
  { key: 'craSubmittedThisWeek', label: 'CRA soumis (semaine)', icon: '✅', color: '#D97706', bg: '#FFFBEB' },
  { key: 'pendingCRAThisWeek', label: 'CRA en attente', icon: '⏳', color: '#DC2626', bg: '#FEF2F2' },
];

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api.get('/api/dashboard').then(r => setData(r.data)).catch(console.error);
  }, []);

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Tableau de bord</h2>
          <p style={styles.subtitle}>Vue d'ensemble de votre activité</p>
        </div>
        {data && (
          <div style={styles.weekBadge}>
            📅 Semaine du {data.currentWeek}
          </div>
        )}
      </div>

      {!data ? (
        <p style={{ color: '#94A3B8' }}>Chargement...</p>
      ) : (
        <div style={styles.grid}>
          {STATS.map(stat => (
            <div key={stat.key} style={styles.card}>
              <div style={{ ...styles.iconWrap, background: stat.bg }}>
                <span style={styles.icon}>{stat.icon}</span>
              </div>
              <div>
                <p style={styles.cardLabel}>{stat.label}</p>
                <p style={{ ...styles.cardValue, color: stat.color }}>
                  {data[stat.key as keyof DashboardData] as number}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' },
  title: { fontSize: '1.5rem', color: '#0F172A', marginBottom: '0.25rem' },
  subtitle: { color: '#64748B', fontSize: '0.9rem' },
  weekBadge: {
    background: '#EFF6FF', color: '#2563EB', borderRadius: '20px',
    padding: '0.4rem 1rem', fontSize: '0.85rem', fontWeight: '500',
    border: '1px solid #BFDBFE',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' },
  card: {
    background: '#FFFFFF', borderRadius: '14px', padding: '1.25rem',
    display: 'flex', alignItems: 'center', gap: '1rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
    border: '1px solid #F1F5F9',
  },
  iconWrap: { width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  icon: { fontSize: '1.4rem' },
  cardLabel: { color: '#64748B', fontSize: '0.8rem', marginBottom: '0.2rem', fontWeight: '500' },
  cardValue: { fontSize: '1.8rem', fontWeight: '700', margin: 0 },
};
