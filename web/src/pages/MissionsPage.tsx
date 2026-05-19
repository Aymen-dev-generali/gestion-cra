import { useEffect, useState } from 'react';
import api from '../api';
import { btn, input, th, td, PageHeader, Card, Badge } from '../components/PageLayout';

interface Consultant { id: string; name: string; }
interface Client { id: string; name: string; }
interface Mission { id: string; title: string; consultant: Consultant; client: Client; startDate: string; endDate: string; tjm: number; active: boolean; }
const empty = { title: '', consultantId: '', clientId: '', startDate: '', endDate: '', tjm: '' };

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    api.get('/api/missions').then(r => setMissions(r.data));
    api.get('/api/consultants/active').then(r => setConsultants(r.data));
    api.get('/api/clients/active').then(r => setClients(r.data));
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, tjm: form.tjm ? Number(form.tjm) : null, endDate: form.endDate || null, active: true };
    editId ? await api.put(`/api/missions/${editId}`, payload) : await api.post('/api/missions', payload);
    setForm(empty); setEditId(null); setShowForm(false); load();
  };

  const handleEdit = (m: Mission) => {
    setEditId(m.id);
    setForm({ title: m.title, consultantId: m.consultant.id, clientId: m.client.id, startDate: m.startDate, endDate: m.endDate || '', tjm: m.tjm?.toString() || '' });
    setShowForm(true); window.scrollTo(0, 0);
  };

  const sel: React.CSSProperties = { ...input, minWidth: '180px' };

  return (
    <div>
      <PageHeader title="Missions" subtitle="Affectez vos consultants à des missions clients" />
      <div style={{ marginBottom: '1.5rem' }}>
        <button style={btn('primary')} onClick={() => { setShowForm(!showForm); setEditId(null); setForm(empty); }}>+ Nouvelle mission</button>
      </div>

      {showForm && (
        <Card style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#0F172A', marginBottom: '1rem', fontSize: '1rem' }}>{editId ? 'Modifier la mission' : 'Nouvelle mission'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start' }}>
            <input style={input} placeholder="Titre de la mission" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
            <select style={sel} value={form.consultantId} onChange={e => setForm({ ...form, consultantId: e.target.value })} required>
              <option value="">— Consultant —</option>
              {consultants.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select style={sel} value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })} required>
              <option value="">— Client —</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input style={{ ...input, maxWidth: '180px' }} type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} required />
            <input style={{ ...input, maxWidth: '180px' }} type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
            <input style={{ ...input, maxWidth: '150px' }} type="number" placeholder="TJM (€)" value={form.tjm} onChange={e => setForm({ ...form, tjm: e.target.value })} />
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <button style={btn('primary')} type="submit">{editId ? '✓ Modifier' : '+ Créer'}</button>
              <button style={btn('ghost')} type="button" onClick={() => { setShowForm(false); setEditId(null); }}>Annuler</button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>{['Mission', 'Consultant', 'Client', 'Début', 'Fin', 'TJM', 'Statut', 'Actions'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {missions.length === 0 && <tr><td colSpan={8} style={{ ...td, textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>Aucune mission</td></tr>}
            {missions.map(m => (
              <tr key={m.id}>
                <td style={{ ...td, fontWeight: '600', color: '#0F172A' }}>{m.title}</td>
                <td style={td}>{m.consultant.name}</td>
                <td style={td}>{m.client.name}</td>
                <td style={td}>{m.startDate}</td>
                <td style={td}>{m.endDate || <span style={{ color: '#CBD5E1' }}>En cours</span>}</td>
                <td style={td}>{m.tjm ? <span style={{ color: '#059669', fontWeight: '600' }}>{m.tjm} €</span> : <span style={{ color: '#CBD5E1' }}>—</span>}</td>
                <td style={td}><Badge label={m.active ? 'Active' : 'Terminée'} color={m.active ? 'blue' : 'red'} /></td>
                <td style={{ ...td, display: 'flex', gap: '0.5rem' }}>
                  <button style={btn('ghost')} onClick={() => handleEdit(m)}>✏</button>
                  <button style={btn('danger')} onClick={() => { api.delete(`/api/missions/${m.id}`); load(); }}>Terminer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
