import React from 'react';

export const btn = (variant: 'primary' | 'danger' | 'ghost' = 'primary'): React.CSSProperties => ({
  padding: '0.55rem 1.1rem', borderRadius: '8px', border: 'none',
  fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
  transition: 'opacity 0.15s',
  ...(variant === 'primary' && {
    background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
    color: '#fff', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
  }),
  ...(variant === 'danger' && {
    background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA',
  }),
  ...(variant === 'ghost' && {
    background: '#F8FAFC', color: '#475569', border: '1px solid #E2E8F0',
  }),
});

export const input: React.CSSProperties = {
  padding: '0.6rem 0.9rem', borderRadius: '8px',
  border: '1.5px solid #E2E8F0', background: '#FFFFFF',
  color: '#1E293B', fontSize: '0.9rem', outline: 'none', flex: 1,
};

export const th: React.CSSProperties = {
  textAlign: 'left', padding: '0.75rem 1rem',
  color: '#64748B', fontSize: '0.78rem', fontWeight: '700',
  textTransform: 'uppercase', letterSpacing: '0.5px',
  borderBottom: '1px solid #F1F5F9', background: '#FAFAFA',
};

export const td: React.CSSProperties = {
  padding: '0.85rem 1rem', color: '#374151',
  fontSize: '0.9rem', borderBottom: '1px solid #F8FAFC',
};

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <h2 style={{ fontSize: '1.4rem', color: '#0F172A', marginBottom: '0.2rem' }}>{title}</h2>
      {subtitle && <p style={{ color: '#64748B', fontSize: '0.875rem' }}>{subtitle}</p>}
    </div>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: '#FFFFFF', borderRadius: '14px', border: '1px solid #F1F5F9',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)', overflow: 'hidden', ...style,
    }}>
      {children}
    </div>
  );
}

export function Badge({ label, color }: { label: string; color: 'green' | 'red' | 'blue' | 'orange' }) {
  const map = {
    green: { bg: '#ECFDF5', text: '#059669' },
    red: { bg: '#FEF2F2', text: '#DC2626' },
    blue: { bg: '#EFF6FF', text: '#2563EB' },
    orange: { bg: '#FFFBEB', text: '#D97706' },
  };
  const c = map[color];
  return (
    <span style={{ background: c.bg, color: c.text, borderRadius: '20px', padding: '0.2rem 0.7rem', fontSize: '0.78rem', fontWeight: '600' }}>
      {label}
    </span>
  );
}
