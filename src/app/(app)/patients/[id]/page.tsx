'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Assessment {
  id: string
  date: string
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
  shareUrl?: string | null
  schemaScores: { schemaName: string; meanScore: number; classification: string }[]
}

interface Patient {
  id: string
  name: string
  birthDate?: string
  gender?: string
  maritalStatus?: string
  profession?: string
  notes?: string
  therapist: { name: string }
  assessments: Assessment[]
}

const STATUS_LABEL: Record<string, string> = {
  COMPLETED: 'Concluída', IN_PROGRESS: 'Em andamento', PENDING: 'Pendente',
}
const STATUS_COLOR: Record<string, string> = {
  COMPLETED: '#10b981', IN_PROGRESS: '#f59e0b', PENDING: '#94a3b8',
}

export default function PatientProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(true)
  const [creatingAssessment, setCreatingAssessment] = useState(false)
  const [patientId, setPatientId] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    params.then(p => {
      setPatientId(p.id)
      fetch(`/api/patients/${p.id}`)
        .then(r => r.json())
        .then(data => { setPatient(data); setLoading(false) })
        .catch(() => setLoading(false))
    })
  }, [])

  async function startAssessment() {
    if (!patientId) return
    setCreatingAssessment(true)
    const res = await fetch('/api/assessments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patientId }),
    })
    if (res.ok) {
      const assessment = await res.json()
      if (assessment.shareUrl && navigator.clipboard) {
        await navigator.clipboard.writeText(assessment.shareUrl)
      }
      router.push(`/assessments/${assessment.id}`)
    } else {
      setCreatingAssessment(false)
    }
  }

  async function copyShareLink(assessment: Assessment) {
    if (!assessment.shareUrl) return
    await navigator.clipboard.writeText(assessment.shareUrl)
    setCopied(assessment.id)
    window.setTimeout(() => setCopied(null), 2200)
  }

  if (loading) return (
    <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>Carregando...</div>
  )
  if (!patient) return (
    <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>Paciente não encontrado.</div>
  )

  const infoItems = [
    { label: 'Gênero', value: patient.gender },
    { label: 'Estado civil', value: patient.maritalStatus },
    { label: 'Profissão', value: patient.profession },
    { label: 'Terapeuta', value: patient.therapist.name },
    { label: 'Nascimento', value: patient.birthDate ? format(new Date(patient.birthDate), 'dd/MM/yyyy') : null },
  ].filter(i => i.value)

  return (
    <div style={{ maxWidth: '900px' }}>
      {/* Back */}
      <button onClick={() => router.back()} style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        background: 'transparent', border: 'none', color: 'var(--muted)',
        cursor: 'pointer', fontSize: '13px', marginBottom: '16px', padding: 0,
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Pacientes
      </button>

      {/* Patient header */}
      <div style={{
        background: 'var(--card)', border: '1px solid var(--card-border)',
        borderRadius: '12px', padding: '24px', marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#e2e8f0', marginBottom: '12px' }}>
              {patient.name}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              {infoItems.map(item => (
                <div key={item.label}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {item.label}
                  </span>
                  <div style={{ fontSize: '14px', color: '#e2e8f0', marginTop: '2px' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          <button id="start-assessment-btn" onClick={startAssessment} disabled={creatingAssessment} style={{
            padding: '10px 18px',
            background: creatingAssessment ? 'rgba(99,102,241,0.5)' : 'var(--primary)',
            border: 'none', borderRadius: '8px',
            color: 'white', cursor: creatingAssessment ? 'not-allowed' : 'pointer',
            fontSize: '14px', fontWeight: 600, flexShrink: 0,
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            {creatingAssessment ? 'Criando...' : 'Nova Avaliação'}
          </button>
        </div>

        {patient.notes && (
          <div style={{
            marginTop: '20px', padding: '14px 16px',
            background: 'var(--muted-bg)', borderRadius: '8px',
            fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6,
          }}>
            <span style={{ fontWeight: 600, color: '#e2e8f0' }}>Observações: </span>
            {patient.notes}
          </div>
        )}
      </div>

      {/* Assessments */}
      <div>
        <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#e2e8f0', marginBottom: '14px' }}>
          Histórico de Avaliações ({patient.assessments.length})
        </h2>

        {patient.assessments.length === 0 ? (
          <div style={{
            background: 'var(--card)', border: '1px solid var(--card-border)',
            borderRadius: '12px', padding: '40px', textAlign: 'center',
          }}>
            <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '16px' }}>
              Nenhuma avaliação realizada ainda.
            </p>
            <button onClick={startAssessment} style={{
              padding: '10px 20px', background: 'var(--primary)', border: 'none',
              borderRadius: '8px', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: 600,
            }}>
              Aplicar YSQ-S3
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {patient.assessments.map(assessment => {
              const top3 = [...(assessment.schemaScores ?? [])]
                .sort((a, b) => b.meanScore - a.meanScore)
                .slice(0, 3)

              return (
                <div key={assessment.id} style={{
                  background: 'var(--card)', border: '1px solid var(--card-border)',
                  borderRadius: '10px', padding: '16px 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: STATUS_COLOR[assessment.status],
                      flexShrink: 0,
                    }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: '#e2e8f0', marginBottom: '4px' }}>
                        {STATUS_LABEL[assessment.status]} · {format(new Date(assessment.date), "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
                      </div>
                      {top3.length > 0 && (
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {top3.map(s => (
                            <span key={s.schemaName} style={{
                              fontSize: '11px', padding: '2px 8px',
                              background: 'var(--muted-bg)', borderRadius: '4px',
                              color: 'var(--muted)',
                            }}>
                              {s.schemaName} {s.meanScore.toFixed(1)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '7px', alignItems: 'center', flexShrink: 0 }}>
                    {assessment.status !== 'COMPLETED' && assessment.shareUrl && (
                      <button onClick={() => copyShareLink(assessment)} style={{
                        padding: '7px 10px', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.35)',
                        borderRadius: '6px', color: '#c7d2fe', cursor: 'pointer', fontSize: '12px', fontWeight: 500,
                      }}>
                        {copied === assessment.id ? 'Copiado ✓' : 'Copiar link'}
                      </button>
                    )}
                    <Link href={
                      assessment.status === 'COMPLETED'
                        ? `/assessments/${assessment.id}/results`
                        : `/assessments/${assessment.id}`
                    } style={{
                      padding: '7px 14px', background: 'var(--muted-bg)', border: '1px solid var(--card-border)',
                      borderRadius: '6px', color: '#e2e8f0', textDecoration: 'none', fontSize: '12px', fontWeight: 500,
                    }}>
                      {assessment.status === 'COMPLETED' ? 'Ver resultado' : 'Continuar'}
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
