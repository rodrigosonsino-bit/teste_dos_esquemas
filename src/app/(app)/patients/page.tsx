'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Patient {
  id: string
  name: string
  birthDate?: string
  gender?: string
  profession?: string
  therapist: { name: string }
  assessments: { id: string; date: string; status: string }[]
}

export default function PatientsPage() {
  const router = useRouter()
  const [patients, setPatients] = useState<Patient[]>([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const limit = 20

  useEffect(() => {
    const timeout = setTimeout(() => fetchPatients(), search ? 400 : 0)
    return () => clearTimeout(timeout)
  }, [search, page])

  async function fetchPatients() {
    setLoading(true)
    const res = await fetch(
      `/api/patients?search=${encodeURIComponent(search)}&page=${page}&limit=${limit}`
    )
    if (res.ok) {
      const data = await res.json()
      setPatients(data.patients)
      setTotal(data.total)
    }
    setLoading(false)
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#e2e8f0', marginBottom: '4px' }}>Pacientes</h1>
          <p style={{ color: 'var(--muted)', fontSize: '14px' }}>{total} paciente{total !== 1 ? 's' : ''} cadastrado{total !== 1 ? 's' : ''}</p>
        </div>
        <Link href="/patients/new" style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 18px', background: 'var(--primary)',
          color: 'white', borderRadius: '8px', textDecoration: 'none',
          fontSize: '14px', fontWeight: 600,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Novo Paciente
        </Link>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{
          position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
          color: 'var(--muted)',
        }}>
          <circle cx="11" cy="11" r="8" stroke="#94a3b8" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          id="patient-search"
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="Buscar paciente..."
          style={{
            width: '100%', maxWidth: '380px',
            padding: '10px 14px 10px 42px',
            background: 'var(--card)', border: '1px solid var(--card-border)',
            borderRadius: '8px', color: 'var(--foreground)', fontSize: '14px', outline: 'none',
          }}
        />
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--card)', border: '1px solid var(--card-border)',
        borderRadius: '12px', overflow: 'hidden',
      }}>
        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 120px',
          padding: '12px 20px',
          borderBottom: '1px solid var(--card-border)',
          fontSize: '12px', fontWeight: 600, color: 'var(--muted)',
          textTransform: 'uppercase', letterSpacing: '0.5px',
        }}>
          <span>Nome</span>
          <span>Terapeuta</span>
          <span>Profissão</span>
          <span>Última avaliação</span>
          <span></span>
        </div>

        {loading ? (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>
            Carregando...
          </div>
        ) : patients.length === 0 ? (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>
            {search ? 'Nenhum paciente encontrado.' : 'Nenhum paciente cadastrado ainda.'}
          </div>
        ) : (
          patients.map((patient, i) => {
            const lastAssessment = patient.assessments[0]
            const statusColors: Record<string, string> = {
              COMPLETED: '#10b981', IN_PROGRESS: '#f59e0b', PENDING: '#94a3b8',
            }
            const statusLabels: Record<string, string> = {
              COMPLETED: 'Concluída', IN_PROGRESS: 'Em andamento', PENDING: 'Pendente',
            }
            return (
              <div key={patient.id} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 120px',
                padding: '14px 20px',
                borderBottom: i < patients.length - 1 ? '1px solid var(--card-border)' : 'none',
                alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: '#e2e8f0' }}>{patient.name}</div>
                  {patient.gender && (
                    <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{patient.gender}</div>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>{patient.therapist.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>{patient.profession ?? '—'}</div>
                <div>
                  {lastAssessment ? (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                      fontSize: '12px',
                    }}>
                      <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: statusColors[lastAssessment.status] ?? '#94a3b8',
                        flexShrink: 0,
                      }}/>
                      <span style={{ color: 'var(--muted)' }}>
                        {statusLabels[lastAssessment.status]}
                      </span>
                    </span>
                  ) : (
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Sem avaliação</span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                  <Link href={`/patients/${patient.id}`} style={{
                    padding: '6px 12px', background: 'var(--muted-bg)',
                    border: '1px solid var(--card-border)', borderRadius: '6px',
                    color: '#e2e8f0', textDecoration: 'none', fontSize: '12px', fontWeight: 500,
                  }}>
                    Ver
                  </Link>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '20px' }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            style={{ padding: '8px 14px', background: 'var(--card)', border: '1px solid var(--card-border)',
              borderRadius: '6px', color: page === 1 ? 'var(--muted)' : '#e2e8f0', cursor: page === 1 ? 'not-allowed' : 'pointer', fontSize: '13px' }}>
            ← Anterior
          </button>
          <span style={{ padding: '8px 14px', color: 'var(--muted)', fontSize: '13px' }}>
            {page} / {totalPages}
          </span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            style={{ padding: '8px 14px', background: 'var(--card)', border: '1px solid var(--card-border)',
              borderRadius: '6px', color: page === totalPages ? 'var(--muted)' : '#e2e8f0', cursor: page === totalPages ? 'not-allowed' : 'pointer', fontSize: '13px' }}>
            Próxima →
          </button>
        </div>
      )}
    </div>
  )
}
