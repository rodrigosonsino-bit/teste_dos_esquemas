import { auth } from '@/lib/auth'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await auth()

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#e2e8f0', marginBottom: '6px' }}>
          Bom dia, {session?.user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
          Plataforma clínica de Schema Therapy — YSQ-S3
        </p>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        <Link href="/patients/new" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'var(--primary-muted)',
            border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: '12px',
            padding: '24px',
            cursor: 'pointer',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'rgba(99,102,241,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '14px',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="7" r="4" stroke="#6366f1" strokeWidth="2"/>
                <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
                <path d="M19 8v6M16 11h6" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#e2e8f0', marginBottom: '4px' }}>
              Novo Paciente
            </div>
            <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
              Cadastrar um novo paciente
            </div>
          </div>
        </Link>

        <Link href="/patients" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--card-border)',
            borderRadius: '12px',
            padding: '24px',
            cursor: 'pointer',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'var(--muted-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '14px',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="9" cy="7" r="4" stroke="var(--muted)" strokeWidth="2"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#e2e8f0', marginBottom: '4px' }}>
              Ver Pacientes
            </div>
            <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
              Lista completa de pacientes
            </div>
          </div>
        </Link>
      </div>

      {/* Info box */}
      <div style={{
        marginTop: '32px',
        padding: '20px 24px',
        background: 'var(--card)',
        border: '1px solid var(--card-border)',
        borderRadius: '12px',
      }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Sprint A — Em implementação
        </div>
        <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
          Módulos ativos: cadastro de pacientes · aplicação YSQ-S3 · motor de correção automática.
          O gráfico radar e o relatório PDF serão entregues no Sprint B.
        </p>
      </div>
    </div>
  )
}
