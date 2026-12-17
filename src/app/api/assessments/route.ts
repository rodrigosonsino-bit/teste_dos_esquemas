import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { patientId } = await req.json()

  // Verifica que o paciente pertence à clínica do usuário
  const patient = await prisma.patient.findFirst({
    where: { id: patientId, clinicId: session.user.clinicId, deletedAt: null },
  })
  if (!patient) {
    return NextResponse.json({ error: 'Paciente não encontrado' }, { status: 404 })
  }

  const assessment = await prisma.assessment.create({
    data: {
      patientId,
      status: 'PENDING',
    },
  })

  return NextResponse.json(assessment, { status: 201 })
}
