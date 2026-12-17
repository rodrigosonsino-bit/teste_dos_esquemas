'use client'

import { useEffect, useState, useCallback, use } from 'react'
import { useRouter } from 'next/navigation'
import { WIZARD_PAGES, ITEM_SCHEMA_MAP, ITEM_TEXT_MAP, LIKERT_LABELS, SCHEMA_NAMES, classifyMeanScore } from '@/lib/ysq-constants'
import { RESPONSE_SCALE } from '@/lib/ysq-items'
import { classifySchemaActivity } from '@/lib/scoring'

interface Assessment {
  id: string
  status: string
  patient: { id: string; name: string }
  itemResponses: { itemNumber: number; value: number }[]
}

export default function AssessmentWizardPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [responses, setResponses] = useState<Record<number, number>>({})
  const [currentPage, setCurrentPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showScale, setShowScale] = useState(false)

  // Carrega avaliação
  useEffect(() => {
    fetch(`/api/assessments/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.error) {
          setAssessment(null)
          setLoading(false)
          return
        }
        if (data.status === 'COMPLETED') {
          router.replace(`/assessments/${id}/results`)
          return
        }
        setAssessment(data)
        const map: Record<number, number> = {}
        for (const r of data.itemResponses ?? []) map[r.itemNumber] = r.value
        setResponses(map)
        const resumePage = WIZARD_PAGES.findIndex(group => group.some(item => map[item] === undefined))
        setCurrentPage(resumePage === -1 ? WIZARD_PAGES.length - 1 : resumePage)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id, router])

  const saveResponse = useCallback(async (itemNumber: number, value: number) => {
    setSaving(itemNumber)
    await fetch(`/api/assessments/${id}/responses`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemNumber, value }),
    })
    setSaving(null)
  }, [id])

  function handleSelect(itemNumber: number, value: number) {
    setResponses(prev => ({ ...prev, [itemNumber]: value }))
    saveResponse(itemNumber, value)
  }

  const currentItems = WIZARD_PAGES[currentPage]
  const answeredOnPage = currentItems.filter(n => responses[n] !== undefined).length
  const totalAnswered = Object.keys(responses).length
  const progressPct = Math.round((totalAnswered / 90) * 100)
  const pageComplete = answeredOnPage === currentItems.length
  const allComplete = totalAnswered === 90
  const liveScores = SCHEMA_NAMES.map(schemaName => {
    const values = Object.entries(responses)
      .filter(([itemNumber]) => ITEM_SCHEMA_MAP[Number(itemNumber)] === schemaName)
      .map(([, value]) => value)
    const rawScore = values.reduce((sum, value) => sum + value, 0)
    const meanScore = values.length ? rawScore / values.length : 0
    return { schemaName, rawScore, meanScore, clinicalItems: values.filter(value => value >= 4).length, highIntensityItems: values.filter(value => value >= 5).length, classification: classifyMeanScore(meanScore) }
  })

  async function handleSubmit() {
    setSubmitting(true)
    setShowConfirm(false)
    const res = await fetch(`/api/assessments/${id}/complete`, { method: 'POST' })
    if (res.ok) {
      router.push(`/assessments/${id}/results`)
    } else {
      const data = await res.json()
      alert(`Erro: ${data.error}${data.missingItems ? ` (itens: ${data.missingItems.join(', ')})` : ''}`)
      setSubmitting(false)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ color: 'var(--muted)', fontSize: '14px' }}>Carregando avaliação...</div>
    </div>
  )

  if (!assessment) return (
    <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>Avaliação não encontrada.</div>
  )

  return (
    <div style={{ maxWidth: '780px' }}>

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#e2e8f0' }}>
              YSQ-S3 — {assessment.patient.name}
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '3px' }}>
              Grupo {currentPage + 1} de 5 · itens {currentItems[0]}–{currentItems[currentItems.length - 1]}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Respondidos</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--primary)' }}>
              {totalAnswered}<span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--muted)' }}>/90</span>
            </div>
          </div>
        </div>

        {/* Barra de progresso */}
        <div style={{ height: '6px', background: 'var(--muted-bg)', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{
            height: '100%', width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #6366f1, #818cf8)',
            borderRadius: '3px', transition: 'width 0.3s ease',
          }} />
        </div>

        {/* Dots de navegação */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {WIZARD_PAGES.map((pageItems, i) => {
            const done = pageItems.filter(n => responses[n] !== undefined).length === pageItems.length
            const isCur = i === currentPage
            return (
              <button key={i} onClick={() => setCurrentPage(i)} title={`Grupo ${i + 1}`} style={{
                width: isCur ? '28px' : '8px', height: '8px', borderRadius: '4px', padding: 0,
                background: done ? '#10b981' : isCur ? 'var(--primary)' : 'var(--muted-bg)',
                border: isCur ? '1px solid rgba(99,102,241,0.5)' : '1px solid transparent',
                cursor: 'pointer', transition: 'all 0.2s ease',
              }} />
            )
          })}
          {saving !== null && (
            <span style={{ marginLeft: '8px', fontSize: '11px', color: 'var(--muted)' }}>Salvando...</span>
          )}
          <button onClick={() => setShowScale(s => !s)} style={{
            marginLeft: 'auto', padding: '4px 10px', fontSize: '11px',
            background: 'transparent', border: '1px solid var(--card-border)',
            borderRadius: '5px', color: 'var(--muted)', cursor: 'pointer',
          }}>
            {showScale ? 'Ocultar escala' : 'Ver escala'}
          </button>
        </div>
      </div>

      {/* Resumo em tempo real para o terapeuta */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '16px 18px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
          <div>
            <h2 style={{ fontSize: '14px', color: '#e2e8f0', marginBottom: '3px' }}>Resumo parcial da avaliação</h2>
            <p style={{ fontSize: '11px', color: 'var(--muted)' }}>Visível somente para o terapeuta · baseado nas respostas já salvas</p>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--primary-hover)' }}>{totalAnswered}/90</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '7px' }}>
          {[...liveScores].sort((a, b) => b.meanScore - a.meanScore).map(score => {
            const activity = classifySchemaActivity(score)
            const label = activity === 'TALVEZ_ATIVO' ? 'Talvez ativo' : activity === 'INTERMEDIARIO' ? 'Intermediário' : 'Não elevado'
            const color = activity === 'TALVEZ_ATIVO' ? '#fca5a5' : activity === 'INTERMEDIARIO' ? '#fcd34d' : '#94a3b8'
            return <div key={score.schemaName} style={{ padding: '7px 9px', borderRadius: '6px', background: 'var(--muted-bg)' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: '5px', fontSize: '11px' }}><span style={{ color: '#cbd5e1' }}>{score.schemaName}</span><span style={{ color, whiteSpace: 'nowrap' }}>{score.meanScore.toFixed(1)} · {label}</span></div><div style={{ height: '3px', background: '#1e293b', borderRadius: '2px', marginTop: '5px' }}><div style={{ height: '100%', width: `${(score.meanScore / 6) * 100}%`, background: color, borderRadius: '2px' }} /></div></div>
          })}
        </div>
      </div>

      {/* Escala de resposta colapsável */}
      {showScale && (
        <div style={{
          marginBottom: '16px', padding: '14px 16px',
          background: 'var(--card)', border: '1px solid var(--card-border)',
          borderRadius: '10px',
        }}>
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#e2e8f0', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Escala de resposta
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {RESPONSE_SCALE.map(r => (
              <div key={r.value} style={{ display: 'flex', gap: '10px', alignItems: 'baseline' }}>
                <span style={{
                  width: '18px', height: '18px', borderRadius: '4px',
                  background: 'var(--primary-muted)', color: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 700, flexShrink: 0,
                }}>
                  {r.value}
                </span>
                <span style={{ fontSize: '12px', color: '#e2e8f0' }}>{r.label}</span>
                <span style={{ fontSize: '11px', color: 'var(--muted)', fontStyle: 'italic' }}>{r.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Instrução (apenas grupo 1) */}
      {currentPage === 0 && !showScale && (
        <div style={{
          padding: '12px 16px', marginBottom: '16px',
          background: 'var(--primary-muted)', border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: '10px', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6,
        }}>
          <strong style={{ color: '#e2e8f0' }}>Instruções: </strong>
          Leia cada afirmativa e escolha o número (1–6) que melhor descreve o quanto ela se aplica a você.
          Respostas são salvas automaticamente conforme você seleciona.
        </div>
      )}

      {/* Itens */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        {currentItems.map((itemNumber) => {
          const schemaName = ITEM_SCHEMA_MAP[itemNumber]
          const itemText = ITEM_TEXT_MAP[itemNumber]
          const selected = responses[itemNumber]
          return (
            <div key={itemNumber} style={{
              background: 'var(--card)',
              border: selected !== undefined
                ? '1px solid rgba(99,102,241,0.35)'
                : '1px solid var(--card-border)',
              borderRadius: '10px', padding: '16px',
              transition: 'border-color 0.15s',
            }}>
              {/* Cabeçalho do item */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '11px', color: 'var(--muted)', fontStyle: 'italic' }}>
                  {schemaName}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 500 }}>
                  {itemNumber}
                </span>
              </div>

              {/* Texto oficial do item */}
              <p style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: 1.65, marginBottom: '14px' }}>
                {itemText}
              </p>

              {/* Escala Likert 1–6 */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '5px' }}>
                {([1, 2, 3, 4, 5, 6] as const).map(v => (
                  <button
                    key={v}
                    id={`item-${itemNumber}-val-${v}`}
                    onClick={() => handleSelect(itemNumber, v)}
                    title={LIKERT_LABELS[v]}
                    style={{
                      padding: '9px 4px', borderRadius: '7px',
                      border: selected === v
                        ? '2px solid var(--primary)'
                        : '1px solid var(--card-border)',
                      background: selected === v ? 'var(--primary-muted)' : 'var(--muted-bg)',
                      color: selected === v ? 'var(--primary-hover)' : 'var(--muted)',
                      fontWeight: selected === v ? 700 : 400,
                      fontSize: '15px', cursor: 'pointer',
                      transition: 'all 0.12s ease',
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>

              {/* Label da resposta selecionada */}
              {selected !== undefined && (
                <div style={{ marginTop: '7px', fontSize: '11px', color: 'var(--muted)', textAlign: 'center' }}>
                  {LIKERT_LABELS[selected]}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Navegação */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 0} style={{
          padding: '10px 20px', background: 'transparent',
          border: '1px solid var(--card-border)', borderRadius: '8px',
          color: currentPage === 0 ? 'var(--muted)' : '#e2e8f0',
          cursor: currentPage === 0 ? 'not-allowed' : 'pointer', fontSize: '14px',
        }}>
          ← Anterior
        </button>

        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
          {answeredOnPage}/{currentItems.length} neste grupo
        </span>

        {currentPage < 4 ? (
          <button onClick={() => setCurrentPage(p => p + 1)} style={{
            padding: '10px 22px',
            background: pageComplete ? 'var(--primary)' : 'var(--muted-bg)',
            border: '1px solid var(--card-border)', borderRadius: '8px',
            color: pageComplete ? 'white' : 'var(--muted)',
            cursor: 'pointer', fontSize: '14px', fontWeight: pageComplete ? 600 : 400,
          }}>
            Próximo →
          </button>
        ) : (
          <button
            id="finalize-btn"
            onClick={() => allComplete && setShowConfirm(true)}
            disabled={!allComplete || submitting}
            style={{
              padding: '10px 24px',
              background: allComplete ? '#10b981' : 'var(--muted-bg)',
              border: 'none', borderRadius: '8px',
              color: allComplete ? 'white' : 'var(--muted)',
              cursor: allComplete ? 'pointer' : 'not-allowed',
              fontSize: '14px', fontWeight: 600,
            }}
          >
            {submitting ? 'Finalizando…' : allComplete ? 'Finalizar ✓' : `Faltam ${90 - totalAnswered}`}
          </button>
        )}
      </div>

      {/* Modal de confirmação */}
      {showConfirm && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 50,
        }}>
          <div style={{
            background: 'var(--card)', border: '1px solid var(--card-border)',
            borderRadius: '14px', padding: '32px', maxWidth: '420px', width: '90%',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e8f0', marginBottom: '10px' }}>
              Confirmar finalização?
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              Todos os 90 itens foram respondidos. Os scores serão calculados automaticamente.
              Esta ação não pode ser desfeita.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowConfirm(false)} style={{
                padding: '10px 20px', background: 'transparent',
                border: '1px solid var(--card-border)', borderRadius: '8px',
                color: 'var(--muted)', cursor: 'pointer', fontSize: '14px',
              }}>
                Revisar
              </button>
              <button id="confirm-finalize" onClick={handleSubmit} style={{
                padding: '10px 24px', background: '#10b981',
                border: 'none', borderRadius: '8px',
                color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: 600,
              }}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
