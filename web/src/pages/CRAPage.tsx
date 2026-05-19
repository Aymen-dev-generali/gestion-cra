import { useEffect, useState } from 'react';
import api from '../api';
import { btn, th, td, PageHeader, Card, Badge } from '../components/PageLayout';

interface Consultant { id: string; name: string; }
interface CRA { id: string; consultant: { name: string }; mission: { title: string; client: { name: string } }; weekStart: string; daysWorked: number; status: string; }

export default function CRAPage() {
  const [cras, setCras] = useState<CRA[]>([]);
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [selectedConsultant, setSelectedConsultant] = useState('');
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [summary, setSummary] = useState<any[]>([]);
  const [tab, setTab] = useState<'list' | 'summary'>('list');

  useEffect(() => {
    api.get('/api/consultants/active').then(r => setConsultants(r.data));
    api.get('/api/cra').then(r => setCras(r.data));
  }, []);

  const loadSummary = () => api.get(`/api/cra/monthly-summary?month=${month}`).then(r => setSummary(r.data));

  const filteredCras = selectedConsultant
    ? cras.filter(c => c.consultant.name === consultants.find(x => x.id === selectedConsultant)?.name)
    : cras;

  return (
    <div>
      <PageHeader title="CRA" subtitle="Comptes rendus d'activité de vos consultants" />

      <div style={styles.tabs}>
        {(['list', 'summary'] as const).map(t => (
          <button key={t} style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }} onClick={() => setTab(t)}>
            {t === 'list' ? '📋 Liste des CRA' : '📊 Récap mensuel'}
          </button>
        ))}
      </div>

      {tab === 'list' && (
        <>
          <div style={styles.filters}>
            <select style={styles.select} value={selectedConsultant} onChange={e => setSelectedConsultant(e.target.value)}>
              <option value="">Tous les consultants</option>
              {consultants.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <span style={styles.count}>{filteredCras.length} CRA</span>
          </div>
          <Card>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>{['Consultant', 'Mission', 'Client', 'Semaine', 'Jours', 'Statut'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>
                {filteredCras.length === 0 && <tr><td colSpan={6} style={{ ...td, textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>Aucun CRA</td></tr>}
                {filteredCras.map(c => (
                  <tr key={c.id}>
                    <td style={{ ...td, fontWeight: '600', color: '#0F172A' }}>{c.consultant.name}</td>
                    <td style={td}>{c.mission.title}</td>
                    <td style={td}>{c.mission.client.name}</td>
                    <td style={td}>{c.weekStart}</td>
                    <td style={td}><span style={{ fontWeight: '600', color: '#2563EB' }}>{c.daysWorked}j</span></td>
                    <td style={td}><Badge label={c.status === 'SUBMITTED' ? 'Soumis' : 'En attente'} color={c.status === 'SUBMITTED' ? 'green' : 'orange'} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}

      {tab === 'summary' && (
        <>
          <div style={styles.filters}>
            <input style={styles.select} type="month" value={month} onChange={e => setMonth(e.target.value)} />
            <button style={btn('primary')} onClick={loadSummary}>Charger le récapitulatif</button>
          </div>
          {summary.length > 0 && (
            <Card>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>{['Client', 'Consultant', 'Jours travaillés', 'TJM', 'Montant total'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
                <tbody>
                  {summary.map((s, i) => (
                    <tr key={i}>
                      <td style={{ ...td, fontWeight: '600', color: '#0F172A' }}>{s.clientName}</td>
                      <td style={td}>{s.consultantName}</td>
                      <td style={td}><span style={{ fontWeight: '600', color: '#2563EB' }}>{s.totalDays}j</span></td>
                      <td style={td}>{s.tjm} €</td>
                      <td style={td}><span style={{ fontWeight: '700', color: '#059669', fontSize: '1rem' }}>{s.totalAmount} €</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
          {summary.length === 0 && (
            <Card style={{ padding: '3rem', textAlign: 'center' }}>
              <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>Sélectionnez un mois et cliquez sur "Charger"</p>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  tabs: { display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' },
  tab: { padding: '0.6rem 1.2rem', borderRadius: '8px', border: '1.5px solid #E2E8F0', background: '#fff', color: '#64748B', cursor: 'pointer', fontWeight: '500', fontSize: '0.875rem' },
  tabActive: { background: '#EFF6FF', color: '#2563EB', borderColor: '#BFDBFE', fontWeight: '600' },
  filters: { display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' },
  select: { padding: '0.6rem 0.9rem', borderRadius: '8px', border: '1.5px solid #E2E8F0', background: '#fff', color: '#1E293B', fontSize: '0.9rem', minWidth: '220px' },
  count: { color: '#94A3B8', fontSize: '0.85rem', marginLeft: 'auto' },
};
