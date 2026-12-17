'use client'

import { use, useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { WIZARD_PAGES, ITEM_TEXT_MAP, LIKERT_LABELS } from '@/lib/ysq-constants'
import { RESPONSE_SCALE } from '@/lib/ysq-items'

interface PublicAssessment {
  status: string
  patient: { name: string }
  itemResponses: { itemNumber: number; value: number }[]
}

export default function PublicResponderPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params)
  const router = useRouter()
  const [assessment, setAssessment] = useState<PublicAssessment | null>(null)
  const [responses, setResponses] = useState<Record<number, number>>({})
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch(`/api/public/assessments/${token}`, { cache: 'no-store' })
      .then(async response => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Link indisponível')
        setAssessment(data)
        const loaded: Record<number, number> = {}
        for (const response of data.itemResponses ?? []) loaded[response.itemNumber] = response.value
        setResponses(loaded)
        const resumePage = WIZARD_PAGES.findIndex(group => group.some(item => loaded[item] === undefined))
        setPage(resumePage === -1 ? WIZARD_PAGES.length - 1 : resumePage)
      })
      .catch(error => setError(error.message))
      .finally(() => setLoading(false))
  }, [token])

  const saveResponse = useCallback(async (itemNumber: number, value: number) => {
    setSaving(true)
    try {
      const response = await fetch(`/api/public/assessments/${token}/responses`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemNumber, value }),
      })
      if (!response.ok) throw new Error('Não foi possível salvar esta resposta.')
      setSavedAt(new Date())
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Não foi possível salvar esta resposta.')
    } finally { setSaving(false) }
  }, [token])

  function select(itemNumber: number, value: number) {
    setResponses(previous => ({ ...previous, [itemNumber]: value }))
    void saveResponse(itemNumber, value)
  }

  async function finish() {
    setSubmitting(true)
    const response = await fetch(`/api/public/assessments/${token}/complete`, { method: 'POST' })
    const data = await response.json()
    if (response.ok) router.replace(`/responder/${token}/concluido`)
    else { setError(data.error || 'Não foi possível finalizar.'); setSubmitting(false) }
  }

  if (loading) return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--muted)' }}>Carregando questionário...</div>
  if (error && !assessment) return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px', textAlign: 'center', color: 'var(--muted)' }}>{error}</div>
  if (!assessment) return null

  const items = WIZARD_PAGES[page]
  const answered = Object.keys(responses).length
  const currentAnswered = items.filter(item => responses[item] !== undefined).length
  const complete = answered === 90

  return (
    <main className="patient-responder" style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 20px 48px' }}>
      <header style={{ marginBottom: '24px' }}>
        <p style={{ color: 'var(--primary-hover)', fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Questionário YSQ-S3</p>
        <h1 style={{ color: '#e2e8f0', fontSize: '24px', margin: '8px 0' }}>Olá, {assessment.patient.name}</h1>
        <p style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: 1.6 }}>Leia cada frase e escolha a resposta que melhor descreve você. Suas respostas são salvas automaticamente.</p>
        <div style={{ height: '6px', background: 'var(--muted-bg)', borderRadius: '3px', marginTop: '16px' }}><div style={{ height: '100%', width: `${Math.round(answered / 90 * 100)}%`, background: 'var(--primary)', borderRadius: '3px' }} /></div>
        <div style={{ color: 'var(--muted)', fontSize: '12px', marginTop: '7px' }}>{answered}/90 respondidos {saving ? '· salvando...' : savedAt ? `· salvo às ${savedAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : ''}</div>
      </header>

      <section className="patient-scale" aria-label="Escala de respostas" style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '10px', padding: '16px', marginBottom: '18px' }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '14px', marginBottom: '10px' }}>Como responder</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '7px' }}>
          {RESPONSE_SCALE.map(option => (
            <div key={option.value} style={{ display: 'flex', gap: '9px', alignItems: 'baseline', color: 'var(--muted)', fontSize: '12px' }}>
              <strong style={{ color: 'var(--primary-hover)', minWidth: '14px' }}>{option.value}</strong>
              <span>{option.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map(item => {
          const selected = responses[item]
          return <section className="patient-question" key={item} style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: '10px', padding: '16px' }}>
            <div style={{ color: 'var(--muted)', fontSize: '11px', marginBottom: '10px' }}>Afirmação {item}</div>
            <p className="patient-question-text" style={{ color: '#e2e8f0', fontSize: '14px', lineHeight: 1.65, marginBottom: '14px' }}>{ITEM_TEXT_MAP[item]}</p>
            <div className="patient-likert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '5px' }}>
              {([1, 2, 3, 4, 5, 6] as const).map(value => <button className="patient-likert-button" key={value} onClick={() => select(item, value)} title={LIKERT_LABELS[value]} style={{ padding: '9px 4px', borderRadius: '7px', border: selected === value ? '2px solid var(--primary)' : '1px solid var(--card-border)', background: selected === value ? 'var(--primary-muted)' : 'var(--muted-bg)', color: selected === value ? 'var(--primary-hover)' : 'var(--muted)', fontWeight: selected === value ? 700 : 400, cursor: 'pointer' }}>{value}</button>)}
            </div>
          </section>
        })}
      </div>

      {error && <p role="alert" style={{ color: '#fca5a5', fontSize: '13px', marginTop: '16px' }}>{error}</p>}
      <div className="patient-navigation" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
        <button onClick={() => setPage(value => value - 1)} disabled={page === 0} style={{ padding: '10px 18px', background: 'transparent', border: '1px solid var(--card-border)', borderRadius: '8px', color: page === 0 ? 'var(--muted)' : '#e2e8f0', cursor: page === 0 ? 'not-allowed' : 'pointer' }}>← Anterior</button>
        <span style={{ color: 'var(--muted)', fontSize: '12px' }}>{currentAnswered}/{items.length} nesta etapa</span>
        {page < WIZARD_PAGES.length - 1 ? <button onClick={() => setPage(value => value + 1)} style={{ padding: '10px 20px', background: 'var(--primary)', border: 0, borderRadius: '8px', color: 'white', cursor: 'pointer' }}>Próximo →</button> : <button onClick={finish} disabled={!complete || submitting} style={{ padding: '10px 20px', background: complete ? '#10b981' : 'var(--muted-bg)', border: 0, borderRadius: '8px', color: complete ? 'white' : 'var(--muted)', cursor: complete ? 'pointer' : 'not-allowed' }}>{submitting ? 'Finalizando...' : complete ? 'Finalizar ✓' : `Faltam ${90 - answered}`}</button>}
      </div>
      <div style={{ marginTop: '28px', padding: '12px 14px', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--muted)', fontSize: '11px', lineHeight: 1.5 }}>Suas respostas serão compartilhadas com o profissional responsável pela aplicação.</div>
    </main>
  )
}
