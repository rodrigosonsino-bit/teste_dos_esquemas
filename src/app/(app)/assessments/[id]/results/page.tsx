'use client'

import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { classificationBg, classifySchemaActivity } from '@/lib/scoring'
import { DOMAIN_SCHEMAS } from '@/lib/ysq-constants'
import { buildClinicalInterpretation } from '@/lib/clinical-interpretation'

interface SchemaScore {
  schemaName: string
  rawScore: number
  meanScore: number
  clinicalItems: number
  highIntensityItems: number
  classification: string
}

interface DomainScore {
  domainName: string
  meanScore: number
}

interface VirtueProfile {
  schemaName: string
  virtue: string
  virtueType: 'DEFICITARIA' | 'COMPENSATORIA' | 'A_DESENVOLVER'
}

interface Assessment {
  id: string
  date: string
  patient: { id: string; name: string }
  itemResponses: { schemaName: string; value: number }[]
  schemaScores: SchemaScore[]
  domainScores: DomainScore[]
  virtueProfiles: VirtueProfile[]
}

const VIRTUE_TYPE_LABEL: Record<string, string> = {
  DEFICITARIA: 'Deficitária',
  COMPENSATORIA: 'Compensatória',
  A_DESENVOLVER: 'A desenvolver',
}
const VIRTUE_TYPE_COLOR: Record<string, string> = {
  DEFICITARIA: 'rgba(239,68,68,0.12)',
  COMPENSATORIA: 'rgba(245,158,11,0.12)',
  A_DESENVOLVER: 'rgba(16,185,129,0.12)',
}
const VIRTUE_TYPE_TEXT: Record<string, string> = {
  DEFICITARIA: '#fca5a5',
  COMPENSATORIA: '#fcd34d',
  A_DESENVOLVER: '#6ee7b7',
}

export default function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'interpretation' | 'schemas' | 'domains' | 'virtues'>('interpretation')
  const [summaryCopied, setSummaryCopied] = useState(false)

  useEffect(() => {
    fetch(`/api/assessments/${id}`)
      .then(r => r.json())
      .then(data => { setAssessment(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ color: 'var(--muted)' }}>Carregando resultados...</div>
    </div>
  )
  if (!assessment) return (
    <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>Avaliação não encontrada.</div>
  )

  const sortedSchemas = [...assessment.schemaScores].sort((a, b) => b.meanScore - a.meanScore)
  const top5 = sortedSchemas.slice(0, 5)
  const clinical = sortedSchemas.filter(s => s.classification === 'Alto' || s.classification === 'Muito Alto')
  const interpretation = buildClinicalInterpretation(assessment.schemaScores, assessment.itemResponses)
  const patientSummaryText = [
    `Resumo do questionário YSQ-S3 — ${assessment.patient.name}`,
    '',
    ...[...assessment.schemaScores].sort((a, b) => b.meanScore - a.meanScore).map(score => {
      const activity = classifySchemaActivity(score)
      const label = activity === 'TALVEZ_ATIVO' ? 'Talvez ativo' : activity === 'INTERMEDIARIO' ? 'Intermediário' : 'Não elevado'
      return `${score.schemaName}: ${label} (média ${score.meanScore.toFixed(2)}, ${score.highIntensityItems} itens 5–6)`
    }),
    '',
    'Material de apoio à conversa terapêutica; não é diagnóstico e deve ser interpretado pelo profissional responsável.',
  ].join('\n')

  async function copySummaryLink() {
    await navigator.clipboard.writeText(window.location.href)
    setSummaryCopied(true)
    window.setTimeout(() => setSummaryCopied(false), 2200)
  }

  const tabStyle = (active: boolean) => ({
    padding: '8px 18px',
    border: active ? '1px solid rgba(99,102,241,0.4)' : '1px solid var(--card-border)',
    background: active ? 'var(--primary-muted)' : 'transparent',
    color: active ? 'var(--primary-hover)' : 'var(--muted)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: active ? 600 : 400,
  })

  return (
    <div style={{ maxWidth: '920px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <Link href={`/patients/${assessment.patient.id}`} style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          color: 'var(--muted)', textDecoration: 'none', fontSize: '13px', marginBottom: '12px',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {assessment.patient.name}
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#e2e8f0', marginBottom: '4px' }}>
              Resultado YSQ-S3
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
              {format(new Date(assessment.date), "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
            </p>
          </div>
          <div className="print-actions" style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <button onClick={() => window.print()} style={{ padding: '8px 11px', background: 'var(--muted-bg)', border: '1px solid var(--card-border)', borderRadius: '7px', color: '#e2e8f0', cursor: 'pointer', fontSize: '12px' }}>Salvar / imprimir PDF</button>
            <button onClick={copySummaryLink} style={{ padding: '8px 11px', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.35)', borderRadius: '7px', color: '#c7d2fe', cursor: 'pointer', fontSize: '12px' }}>{summaryCopied ? 'Link copiado ✓' : 'Copiar link do resumo'}</button>
            <a href={`https://wa.me/?text=${encodeURIComponent(patientSummaryText)}`} target="_blank" rel="noreferrer" style={{ padding: '8px 11px', background: '#14532d', border: '1px solid #166534', borderRadius: '7px', color: '#bbf7d0', textDecoration: 'none', fontSize: '12px' }}>Enviar resumo no WhatsApp</a>
          </div>
          <div style={{
            padding: '6px 14px',
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.3)',
            borderRadius: '6px',
            color: '#6ee7b7', fontSize: '13px', fontWeight: 600,
          }}>
            ✓ Concluído
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }}>
        {[
          { label: 'Esquemas em faixa alta', value: clinical.length, sub: '(referência descritiva)', color: '#f87171' },
          {
            label: 'Esquema mais elevado',
            value: top5[0]?.schemaName ?? '—',
            sub: top5[0] ? `Média ${top5[0].meanScore.toFixed(1)}` : '',
            color: 'var(--primary-hover)',
            small: true,
          },
          {
            label: 'Domínio mais elevado',
            value: assessment.domainScores.sort((a, b) => b.meanScore - a.meanScore)[0]?.domainName ?? '—',
            sub: '',
            color: '#fcd34d',
            small: true,
          },
        ].map(card => (
          <div key={card.label} style={{
            background: 'var(--card)', border: '1px solid var(--card-border)',
            borderRadius: '10px', padding: '18px',
          }}>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {card.label}
            </div>
            <div style={{
              fontSize: card.small ? '15px' : '28px',
              fontWeight: 700, color: card.color, lineHeight: 1.2,
            }}>
              {card.value}
            </div>
            {card.sub && <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>{card.sub}</div>}
          </div>
        ))}
      </div>

      {/* Top 5 highlight */}
      <div style={{
        background: 'var(--card)', border: '1px solid var(--card-border)',
        borderRadius: '12px', padding: '20px', marginBottom: '20px',
      }}>
        <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#e2e8f0', marginBottom: '14px' }}>
          Top 5 Esquemas Mais Elevados
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {top5.map((s, i) => (
            <div key={s.schemaName} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: i === 0 ? 'var(--primary-muted)' : 'var(--muted-bg)',
                color: i === 0 ? 'var(--primary)' : 'var(--muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: 700, flexShrink: 0,
              }}>
                {i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', color: '#e2e8f0' }}>{s.schemaName}</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#e2e8f0' }}>
                    {s.meanScore.toFixed(1)}
                  </span>
                </div>
                <div style={{ height: '6px', background: 'var(--muted-bg)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${(s.meanScore / 6) * 100}%`,
                    background: s.classification === 'Muito Alto' ? '#ef4444'
                      : s.classification === 'Alto' ? '#f97316'
                      : s.classification === 'Moderado' ? '#f59e0b'
                      : '#10b981',
                    borderRadius: '3px',
                    transition: 'width 0.5s ease',
                  }} />
                </div>
              </div>
              <span style={{
                fontSize: '11px', padding: '3px 8px', borderRadius: '4px', flexShrink: 0,
                ...Object.fromEntries(
                  Object.entries(classificationBg(s.classification))
                ),
              }}
                className={classificationBg(s.classification)}
              >
                {s.classification}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button style={tabStyle(activeTab === 'interpretation')} onClick={() => setActiveTab('interpretation')}>
          Leitura para exploração
        </button>
        <button style={tabStyle(activeTab === 'schemas')} onClick={() => setActiveTab('schemas')}>
          18 Esquemas
        </button>
        <button style={tabStyle(activeTab === 'domains')} onClick={() => setActiveTab('domains')}>
          5 Domínios
        </button>
        <button style={tabStyle(activeTab === 'virtues')} onClick={() => setActiveTab('virtues')}>
          Perfil de Virtudes
        </button>
      </div>

      {/* Tab: Clinical interpretation */}
      {activeTab === 'interpretation' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{
            background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: '12px', padding: '18px', color: '#c7d2fe', fontSize: '13px', lineHeight: 1.6,
          }}>
            <strong style={{ color: '#e0e7ff' }}>Como ler esta seção:</strong>{' '}
            {interpretation.notice}
          </div>

          {!interpretation.determinate ? (
            <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', color: 'var(--muted)', fontSize: '14px' }}>
              {interpretation.reason}
            </div>
          ) : (
            <>
              <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '20px' }}>
                <h2 style={{ fontSize: '15px', color: '#e2e8f0', marginBottom: '14px' }}>Maiores médias observadas</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {interpretation.topSchemas.map((reading, index) => (
                    <div key={reading.schemaName} style={{ borderBottom: index < interpretation.topSchemas.length - 1 ? '1px solid var(--card-border)' : 'none', paddingBottom: index < interpretation.topSchemas.length - 1 ? '14px' : 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline', marginBottom: '5px' }}>
                        <span style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600 }}>{index + 1}. {reading.schemaName}</span>
                        <span style={{ color: 'var(--primary-hover)', fontWeight: 700 }}>{reading.meanScore.toFixed(2)} · {reading.highIntensityItems} itens 5–6</span>
                      </div>
                      <div style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '7px' }}>{reading.band}</div>
                      <p style={{ color: '#cbd5e1', fontSize: '13px', lineHeight: 1.55, marginBottom: '6px' }}>{reading.description}</p>
                      <p style={{ color: '#a5b4fc', fontSize: '13px', lineHeight: 1.55, marginBottom: '6px' }}><strong>Hipótese para explorar:</strong> {reading.hypothesis}</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', color: 'var(--muted)', fontSize: '12px' }}>
                        {reading.questions.map(question => <span key={question}>• {question}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '20px' }}>
                <h2 style={{ fontSize: '15px', color: '#e2e8f0', marginBottom: '8px' }}>Classificação descritiva dos 18 esquemas</h2>
                <p style={{ color: 'var(--muted)', fontSize: '12px', lineHeight: 1.5, marginBottom: '14px' }}>“Talvez ativo” indica pelo menos 2 itens 5–6 no formulário curto e serve para exploração clínica. Não é diagnóstico nem confirmação de esquema.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                  {[...assessment.schemaScores].sort((a, b) => b.meanScore - a.meanScore).map(score => {
                    const activity = classifySchemaActivity(score)
                    const label = activity === 'TALVEZ_ATIVO' ? 'Talvez ativo' : activity === 'INTERMEDIARIO' ? 'Intermediário' : 'Não elevado'
                    const color = activity === 'TALVEZ_ATIVO' ? '#fca5a5' : activity === 'INTERMEDIARIO' ? '#fcd34d' : '#94a3b8'
                    return <div key={score.schemaName} style={{ padding: '9px 10px', borderRadius: '7px', background: 'var(--muted-bg)' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', color: '#cbd5e1', fontSize: '12px' }}><span>{score.schemaName}</span><span style={{ color, whiteSpace: 'nowrap' }}>{label}</span></div><div style={{ color: 'var(--muted)', fontSize: '11px', marginTop: '4px' }}>Média {score.meanScore.toFixed(2)} · {score.highIntensityItems} itens 5–6 · {score.classification}</div></div>
                  })}
                </div>
              </div>

              <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '20px' }}>
                <h2 style={{ fontSize: '15px', color: '#e2e8f0', marginBottom: '14px' }}>Domínios por média observada</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {interpretation.domains.map(domain => (
                    <div key={domain.domainName} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '10px 0', borderBottom: '1px solid var(--card-border)' }}>
                      <div><div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 600 }}>{domain.domainName}</div><div style={{ color: 'var(--muted)', fontSize: '11px', marginTop: '3px' }}>{domain.schemas.join(' · ')}</div></div>
                      <span style={{ color: '#e2e8f0', fontWeight: 700 }}>{domain.meanScore.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '20px' }}>
                <h2 style={{ fontSize: '15px', color: '#e2e8f0', marginBottom: '8px' }}>Faixa baixa nesta aplicação</h2>
                <p style={{ color: 'var(--muted)', fontSize: '12px', lineHeight: 1.5, marginBottom: '12px' }}>Isso descreve apenas a baixa elevação observada neste preenchimento; não significa ausência do tema na vida da pessoa.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {interpretation.lowSchemas.map(schema => <span key={schema.schemaName} style={{ padding: '6px 10px', borderRadius: '6px', background: 'var(--muted-bg)', color: '#cbd5e1', fontSize: '12px' }}>{schema.schemaName} · {schema.meanScore.toFixed(2)}</span>)}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Tab: Schemas */}
      {activeTab === 'schemas' && (
        <div style={{
          background: 'var(--card)', border: '1px solid var(--card-border)',
          borderRadius: '12px', overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 80px 100px 70px 70px 120px',
            padding: '10px 20px',
            borderBottom: '1px solid var(--card-border)',
            fontSize: '11px', fontWeight: 600, color: 'var(--muted)',
            textTransform: 'uppercase', letterSpacing: '0.5px',
          }}>
            <span>Esquema</span>
            <span style={{ textAlign: 'center' }}>Média</span>
            <span style={{ textAlign: 'center' }}>Pontuação</span>
            <span style={{ textAlign: 'center' }}>Clínicos</span>
            <span style={{ textAlign: 'center' }}>Intensos</span>
            <span style={{ textAlign: 'center' }}>Classificação</span>
          </div>
          {sortedSchemas.map((s, i) => (
            <div key={s.schemaName} style={{
              display: 'grid',
              gridTemplateColumns: '2fr 80px 100px 70px 70px 120px',
              padding: '12px 20px',
              borderBottom: i < sortedSchemas.length - 1 ? '1px solid var(--card-border)' : 'none',
              alignItems: 'center',
            }}>
              <span style={{ fontSize: '13px', color: '#e2e8f0' }}>{s.schemaName}</span>
              <span style={{ textAlign: 'center', fontWeight: 700, fontSize: '15px', color: '#e2e8f0' }}>
                {s.meanScore.toFixed(1)}
              </span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ height: '6px', background: 'var(--muted-bg)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${(s.meanScore / 6) * 100}%`,
                    background: s.classification === 'Muito Alto' ? '#ef4444'
                      : s.classification === 'Alto' ? '#f97316'
                      : s.classification === 'Moderado' ? '#f59e0b'
                      : '#94a3b8',
                    borderRadius: '3px',
                  }} />
                </div>
              </div>
              <span style={{ textAlign: 'center', fontSize: '13px', color: s.clinicalItems > 0 ? '#fcd34d' : 'var(--muted)' }}>
                {s.clinicalItems}
              </span>
              <span style={{ textAlign: 'center', fontSize: '13px', color: s.highIntensityItems > 0 ? '#f87171' : 'var(--muted)' }}>
                {s.highIntensityItems}
              </span>
              <div style={{ textAlign: 'center' }}>
                <span style={{
                  display: 'inline-block', padding: '3px 10px', borderRadius: '4px',
                  fontSize: '11px', fontWeight: 500,
                  background: s.classification === 'Muito Alto' ? 'rgba(239,68,68,0.1)'
                    : s.classification === 'Alto' ? 'rgba(249,115,22,0.1)'
                    : s.classification === 'Moderado' ? 'rgba(245,158,11,0.1)'
                    : s.classification === 'Baixo' ? 'rgba(16,185,129,0.1)'
                    : 'rgba(148,163,184,0.1)',
                  color: s.classification === 'Muito Alto' ? '#fca5a5'
                    : s.classification === 'Alto' ? '#fdba74'
                    : s.classification === 'Moderado' ? '#fcd34d'
                    : s.classification === 'Baixo' ? '#6ee7b7'
                    : '#94a3b8',
                }}>
                  {s.classification}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Domains */}
      {activeTab === 'domains' && (
        <div style={{
          background: 'var(--card)', border: '1px solid var(--card-border)',
          borderRadius: '12px', padding: '20px',
          display: 'flex', flexDirection: 'column', gap: '16px',
        }}>
          {assessment.domainScores
            .sort((a, b) => b.meanScore - a.meanScore)
            .map(domain => {
              const pct = (domain.meanScore / 6) * 100
              const schemas = Object.entries(DOMAIN_SCHEMAS).find(([k]) => k === domain.domainName)?.[1] as string[] ?? []
              return (
                <div key={domain.domainName}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#e2e8f0' }}>{domain.domainName}</div>
                      <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                        {schemas.join(' · ')}
                      </div>
                    </div>
                    <span style={{ fontSize: '20px', fontWeight: 700, color: '#e2e8f0' }}>
                      {domain.meanScore.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ height: '10px', background: 'var(--muted-bg)', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${pct}%`,
                      background: pct > 66 ? '#ef4444' : pct > 50 ? '#f97316' : pct > 33 ? '#f59e0b' : '#6366f1',
                      borderRadius: '5px',
                      transition: 'width 0.5s ease',
                    }} />
                  </div>
                </div>
              )
            })}
        </div>
      )}

      {/* Tab: Virtues */}
      {activeTab === 'virtues' && (
        <div>
          {assessment.virtueProfiles.length === 0 ? (
            <div style={{
              background: 'var(--card)', border: '1px solid var(--card-border)',
              borderRadius: '12px', padding: '40px', textAlign: 'center',
            }}>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
                Nenhum esquema em faixa alta nesta aplicação — perfil de virtudes não gerado.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(['DEFICITARIA', 'COMPENSATORIA', 'A_DESENVOLVER'] as const).map(type => {
                const items = assessment.virtueProfiles.filter(v => v.virtueType === type)
                if (items.length === 0) return null
                return (
                  <div key={type} style={{
                    background: 'var(--card)', border: '1px solid var(--card-border)',
                    borderRadius: '10px', padding: '18px',
                  }}>
                    <h3 style={{
                      fontSize: '13px', fontWeight: 600, marginBottom: '12px',
                      color: VIRTUE_TYPE_TEXT[type],
                      textTransform: 'uppercase', letterSpacing: '0.5px',
                    }}>
                      {VIRTUE_TYPE_LABEL[type]}
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {items.map((v, i) => (
                        <div key={i} style={{
                          padding: '5px 12px',
                          background: VIRTUE_TYPE_COLOR[type],
                          border: `1px solid ${VIRTUE_TYPE_TEXT[type]}33`,
                          borderRadius: '6px',
                          fontSize: '13px',
                        }}>
                          <span style={{ color: 'var(--muted)', fontSize: '11px', marginRight: '6px' }}>
                            {v.schemaName.split('/')[0]}
                          </span>
                          <span style={{ color: VIRTUE_TYPE_TEXT[type] }}>{v.virtue}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Clinical notice */}
      <div style={{
        marginTop: '24px', padding: '14px 18px',
        background: 'rgba(245,158,11,0.07)',
        border: '1px solid rgba(245,158,11,0.25)',
        borderRadius: '10px',
        fontSize: '12px', color: '#a3a3a3', lineHeight: 1.6,
      }}>
        ⚠️ <strong style={{ color: '#fcd34d' }}>Aviso clínico:</strong> Este relatório é um instrumento de apoio à formulação de caso.
        Não substitui entrevista clínica e não constitui diagnóstico. Os resultados devem ser interpretados
        por profissional habilitado no contexto da relação terapêutica.
      </div>
    </div>
  )
}
