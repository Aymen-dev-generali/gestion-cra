import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ConsultantsPage from './pages/ConsultantsPage';
import ClientsPage from './pages/ClientsPage';
import MissionsPage from './pages/MissionsPage';
import CRAPage from './pages/CRAPage';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Tableau de bord', icon: '▦' },
  { to: '/consultants', label: 'Consultants', icon: '👤' },
  { to: '/clients', label: 'Clients', icon: '🏢' },
  { to: '/missions', label: 'Missions', icon: '📋' },
  { to: '/cra', label: 'CRA', icon: '📅' },
];

export default function App() {
  const { session, loading, signOut } = useAuth();

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#F0F4F8' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={styles.spinner} />
        <p style={{ color: '#64748B', marginTop: '1rem' }}>Chargement...</p>
      </div>
    </div>
  );

  if (!session) return <LoginPage />;

  return (
    <div style={styles.layout}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>W</div>
          <div>
            <div style={styles.brandName}>WAYS2SAFE</div>
            <div style={styles.brandSub}>Gestion CRA</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <p style={styles.navLabel}>MENU</p>
          {NAV_ITEMS.map(item => (
            <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
              ...styles.navItem,
              ...(isActive ? styles.navItemActive : {}),
            })}>
              <span style={styles.navIcon}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={styles.sidebarFooter}>
          <div style={styles.userInfo}>
            <div style={styles.avatar}>{session.user.email?.[0].toUpperCase()}</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={styles.userEmail}>{session.user.email}</div>
              <div style={styles.userRole}>Manager</div>
            </div>
          </div>
          <button style={styles.logoutBtn} onClick={signOut} title="Déconnexion">⏻</button>
        </div>
      </aside>

      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/consultants" element={<ConsultantsPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/missions" element={<MissionsPage />} />
          <Route path="/cra" element={<CRAPage />} />
        </Routes>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  layout: { display: 'flex', minHeight: '100vh', background: '#F0F4F8' },

  sidebar: {
    width: '260px', flexShrink: 0,
    background: '#FFFFFF',
    borderRight: '1px solid #E2E8F0',
    display: 'flex', flexDirection: 'column',
    padding: '1.5rem 1rem',
    boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
  },

  brand: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem', marginBottom: '2rem' },
  brandIcon: {
    width: '40px', height: '40px', borderRadius: '10px',
    background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
    color: '#fff', fontWeight: '800', fontSize: '1.2rem',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
  },
  brandName: { fontWeight: '700', fontSize: '1rem', color: '#1E293B', letterSpacing: '-0.3px' },
  brandSub: { fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' },

  nav: { display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 },
  navLabel: { fontSize: '0.65rem', fontWeight: '700', color: '#94A3B8', letterSpacing: '1px', textTransform: 'uppercase', padding: '0 0.75rem', marginBottom: '0.5rem' },
  navItem: {
    display: 'flex', alignItems: 'center', gap: '0.75rem',
    padding: '0.65rem 0.75rem', borderRadius: '10px',
    color: '#64748B', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500',
    transition: 'all 0.15s',
  },
  navItemActive: {
    background: '#EFF6FF', color: '#2563EB', fontWeight: '600',
  },
  navIcon: { fontSize: '1rem', width: '20px', textAlign: 'center' },
  navDot: {},

  sidebarFooter: {
    borderTop: '1px solid #F1F5F9', paddingTop: '1rem', marginTop: '1rem',
    display: 'flex', alignItems: 'center', gap: '0.5rem',
  },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1, overflow: 'hidden' },
  avatar: {
    width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
    color: '#fff', fontWeight: '700', fontSize: '0.85rem',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  userEmail: { fontSize: '0.75rem', color: '#1E293B', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  userRole: { fontSize: '0.65rem', color: '#94A3B8' },
  logoutBtn: {
    background: 'none', border: '1px solid #E2E8F0', borderRadius: '8px',
    padding: '0.4rem 0.5rem', cursor: 'pointer', color: '#EF4444',
    fontSize: '1rem', flexShrink: 0,
  },

  main: { flex: 1, padding: '2rem', overflowY: 'auto', minWidth: 0 },

  spinner: {
    width: '40px', height: '40px', borderRadius: '50%',
    border: '3px solid #E2E8F0', borderTopColor: '#2563EB',
    animation: 'spin 0.8s linear infinite', margin: '0 auto',
  },
};
