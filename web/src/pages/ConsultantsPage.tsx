import { useEffect, useState } from 'react';
import api from '../api';
import { btn, input, th, td, PageHeader, Card, Badge } from '../components/PageLayout';

interface Consultant { id: string; name: string; email: string; phone: string; active: boolean; }
const empty = { name: '', email: '', phone: '' };

export default function ConsultantsPage() {
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [inviting, setInviting] = useState<string | null>(null);
  const [inviteMsg, setInviteMsg] = useState<{ id: string; ok: boolean } | null>(null);

  const load = () => api.get('/api/consultants').then(r => setConsultants(r.data));
  useEffect(() => { load(); }, []);

  const handleInvite = async (c: Consultant) => {
    setInviting(c.id);
    setInviteMsg(null);
    try {
      await api.post(`/api/consultants/${c.id}/invite`);
      setInviteMsg({ id: c.id, ok: true });
    } catch {
      setInviteMsg({ id: c.id, ok: false });
    } finally {
      setInviting(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    try {
      editId ? await api.put(`/api/consultants/${editId}`, { ...form, active: true })
              : await api.post('/api/consultants', { ...form, active: true });
      setForm(empty); setEditId(null); setShowForm(false); load();
    } catch { setError('Erreur lors de la sauvegarde'); }
  };

  const handleEdit = (c: Consultant) => {
    setEditId(c.id); setForm({ name: c.name, email: c.email, phone: c.phone || '' });
    setShowForm(true); window.scrollTo(0, 0);
  };

  return (
    <div>
      <PageHeader title="Consultants" subtitle="Gérez vos consultants et leurs profils" />

      <div style={{ marginBottom: '1.5rem' }}>
        <button style={btn('primary')} onClick={() => { setShowForm(!showForm); setEditId(null); setForm(empty); }}>
          + Ajouter un consultant
        </button>
      </div>

      {showForm && (
        <Card style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#0F172A', marginBottom: '0.5rem', fontSize: '1rem' }}>
            {editId ? 'Modifier le consultant' : 'Nouveau consultant'}
          </h3>
          {!editId && (
            <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1rem', background: '#EFF6FF', borderRadius: 8, padding: '8px 12px', borderLeft: '3px solid #2563EB' }}>
              📧 Un email d'invitation sera automatiquement envoyé au consultant pour qu'il crée son mot de passe.
            </p>
          )}
          <form onSubmit={handleSubmit} style={styles.form}>
            <input style={input} placeholder="Nom complet" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input style={input} placeholder="Adresse email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <input style={input} placeholder="Téléphone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            {error && <p style={{ color: '#DC2626', fontSize: '0.85rem' }}>{error}</p>}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={btn('primary')} type="submit">{editId ? '✓ Modifier' : '+ Ajouter'}</button>
              <button style={btn('ghost')} type="button" onClick={() => { setShowForm(false); setEditId(null); }}>Annuler</button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{['Nom', 'Email', 'Téléphone', 'Statut', 'Actions'].map(h => <th key={h} style={th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {consultants.length === 0 && (
              <tr><td colSpan={5} style={{ ...td, textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>Aucun consultant</td></tr>
            )}
            {consultants.map(c => (
              <tr key={c.id} style={{ transition: 'background 0.1s' }}>
                <td style={{ ...td, fontWeight: '600', color: '#0F172A' }}>{c.name}</td>
                <td style={td}>{c.email}</td>
                <td style={td}>{c.phone || <span style={{ color: '#CBD5E1' }}>—</span>}</td>
                <td style={td}><Badge label={c.active ? 'Actif' : 'Inactif'} color={c.active ? 'green' : 'red'} /></td>
                <td style={{ ...td }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button style={btn('ghost')} onClick={() => handleEdit(c)}>✏ Modifier</button>
                    <button
                      style={{ ...btn('ghost'), color: '#2563EB', borderColor: '#BFDBFE', opacity: inviting === c.id ? 0.6 : 1 }}
                      disabled={inviting === c.id}
                      onClick={() => handleInvite(c)}
                    >
                      {inviting === c.id ? '⏳ Envoi...' : '📧 Inviter'}
                    </button>
                    <button style={btn('danger')} onClick={() => { api.delete(`/api/consultants/${c.id}`); load(); }}>Désactiver</button>
                  </div>
                  {inviteMsg?.id === c.id && (
                    <p style={{ fontSize: '0.8rem', marginTop: 4, color: inviteMsg.ok ? '#059669' : '#DC2626' }}>
                      {inviteMsg.ok ? '✓ Invitation envoyée !' : '✗ Erreur lors de l\'envoi'}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start' },
};
