'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GENDER_OPTIONS = ['Masculino', 'Feminino', 'Não-binário', 'Prefiro não informar']
const MARITAL_OPTIONS = ['Solteiro(a)', 'Casado(a)', 'União estável', 'Divorciado(a)', 'Viúvo(a)']

export default function NewPatientPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    birthDate: '',
    gender: '',
    maritalStatus: '',
    profession: '',
    notes: '',
  })

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      const patient = await res.json()
      router.push(`/patients/${patient.id}`)
    } else {
      const data = await res.json()
      setError(data?.error?.formErrors?.[0] ?? 'Erro ao cadastrar paciente.')
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    background: 'var(--muted-bg)',
    border: '1px solid var(--card-border)',
    borderRadius: '8px',
    color: 'var(--foreground)',
    fontSize: '14px',
    outline: 'none',
  }

  const labelStyle = {
    display: 'block' as const,
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--muted)',
    marginBottom: '8px',
  }

  return (
    <div style={{ maxWidth: '640px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <button onClick={() => router.back()} style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'transparent', border: 'none', color: 'var(--muted)',
          cursor: 'pointer', fontSize: '13px', marginBottom: '12px', padding: 0,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Voltar
        </button>
        <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#e2e8f0', marginBottom: '4px' }}>Novo Paciente</h1>
        <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Preencha os dados do paciente</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--card-border)',
          borderRadius: '12px',
          padding: '28px',
        }}>
          {/* Nome (obrigatório) */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Nome completo *</label>
            <input id="patient-name" type="text" required value={form.name}
              onChange={e => update('name', e.target.value)}
              placeholder="Nome do paciente"
              style={inputStyle} />
          </div>

          {/* Data nascimento + Gênero */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={labelStyle}>Data de nascimento</label>
              <input id="patient-birthdate" type="date" value={form.birthDate}
                onChange={e => update('birthDate', e.target.value)}
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Gênero</label>
              <select id="patient-gender" value={form.gender}
                onChange={e => update('gender', e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Selecionar...</option>
                {GENDER_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Estado civil + Profissão */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={labelStyle}>Estado civil</label>
              <select id="patient-marital" value={form.maritalStatus}
                onChange={e => update('maritalStatus', e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Selecionar...</option>
                {MARITAL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Profissão</label>
              <input id="patient-profession" type="text" value={form.profession}
                onChange={e => update('profession', e.target.value)}
                placeholder="Ex: Engenheiro"
                style={inputStyle} />
            </div>
          </div>

          {/* Observações */}
          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Observações clínicas</label>
            <textarea id="patient-notes" value={form.notes}
              onChange={e => update('notes', e.target.value)}
              placeholder="Queixa principal, encaminhamento, notas relevantes..."
              rows={4}
              style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.5 }} />
          </div>

          {error && (
            <div style={{
              padding: '12px 16px', marginBottom: '20px',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '8px', color: '#fca5a5', fontSize: '13px',
            }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={() => router.back()} style={{
              padding: '10px 20px', background: 'transparent',
              border: '1px solid var(--card-border)', borderRadius: '8px',
              color: 'var(--muted)', cursor: 'pointer', fontSize: '14px',
            }}>
              Cancelar
            </button>
            <button id="submit-patient" type="submit" disabled={loading} style={{
              padding: '10px 24px',
              background: loading ? 'rgba(99,102,241,0.5)' : 'var(--primary)',
              border: 'none', borderRadius: '8px',
              color: 'white', cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px', fontWeight: 600,
            }}>
              {loading ? 'Salvando...' : 'Cadastrar Paciente'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
