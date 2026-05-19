import { useEffect, useState } from 'react';
import api from '../api';
import { btn, input, th, td, PageHeader, Card, Badge } from '../components/PageLayout';

interface Client { id: string; name: string; contactName: string; contactEmail: string; address: string; active: boolean; }
const empty = { name: '', contactName: '', contactEmail: '', address: '' };

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get('/api/clients').then(r => setClients(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    editId ? await api.put(`/api/clients/${editId}`, { ...form, active: true })
           : await api.post('/api/clients', { ...form, active: true });
    setForm(empty); setEditId(null); setShowForm(false); load();
  };

  const handleEdit = (c: Client) => {
    setEditId(c.id);
    setForm({ name: c.name, contactName: c.contactName || '', contactEmail: c.contactEmail || '', address: c.address || '' });
    setShowForm(true); window.scrollTo(0, 0);
  };

  return (
    <div>
      <PageHeader title="Clients" subtitle="Gérez votre portefeuille clients" />
      <div style={{ marginBottom: '1.5rem' }}>
        <button style={btn('primary')} onClick={() => { setShowForm(!showForm); setEditId(null); setForm(empty); }}>+ Ajouter un client</button>
      </div>

      {showForm && (
        <Card style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#0F172A', marginBottom: '1rem', fontSize: '1rem' }}>{editId ? 'Modifier le client' : 'Nouveau client'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start' }}>
            <input style={input} placeholder="Nom du client" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input style={input} placeholder="Nom du contact" value={form.contactName} onChange={e => setForm({ ...form, contactName: e.target.value })} />
            <input style={input} placeholder="Email du contact" type="email" value={form.contactEmail} onChange={e => setForm({ ...form, contactEmail: e.target.value })} />
            <input style={input} placeholder="Adresse" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <button style={btn('primary')} type="submit">{editId ? '✓ Modifier' : '+ Ajouter'}</button>
              <button style={btn('ghost')} type="button" onClick={() => { setShowForm(false); setEditId(null); }}>Annuler</button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>{['Client', 'Contact', 'Email contact', 'Adresse', 'Statut', 'Actions'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {clients.length === 0 && <tr><td colSpan={6} style={{ ...td, textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>Aucun client</td></tr>}
            {clients.map(c => (
              <tr key={c.id}>
                <td style={{ ...td, fontWeight: '600', color: '#0F172A' }}>{c.name}</td>
                <td style={td}>{c.contactName || <span style={{ color: '#CBD5E1' }}>—</span>}</td>
                <td style={td}>{c.contactEmail || <span style={{ color: '#CBD5E1' }}>—</span>}</td>
                <td style={td}>{c.address || <span style={{ color: '#CBD5E1' }}>—</span>}</td>
                <td style={td}><Badge label={c.active ? 'Actif' : 'Inactif'} color={c.active ? 'green' : 'red'} /></td>
                <td style={{ ...td, display: 'flex', gap: '0.5rem' }}>
                  <button style={btn('ghost')} onClick={() => handleEdit(c)}>✏ Modifier</button>
                  <button style={btn('danger')} onClick={() => { api.delete(`/api/clients/${c.id}`); load(); }}>Désactiver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
