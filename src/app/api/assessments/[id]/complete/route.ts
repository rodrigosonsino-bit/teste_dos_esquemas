import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import {
  calculateSchemaScores,
  calculateDomainScores,
  calculateVirtueProfile,
} from '@/lib/scoring'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const session = await auth()
  if (!session?.user?.clinicId) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const assessment = await prisma.assessment.findFirst({
    where: { id, patient: { clinicId: session.user.clinicId, deletedAt: null } },
    include: { itemResponses: true },
  })

  if (!assessment || assessment.status === 'COMPLETED') {
    return NextResponse.json({ error: 'Avaliação inválida ou já finalizada' }, { status: 400 })
  }

  // Valida que todos os 90 itens foram respondidos
  if (assessment.itemResponses.length < 90) {
    const answered = new Set(assessment.itemResponses.map((r) => r.itemNumber))
    const missing = []
    for (let i = 1; i <= 90; i++) {
      if (!answered.has(i)) missing.push(i)
    }
    return NextResponse.json(
      { error: 'Questionário incompleto', missingItems: missing },
      { status: 422 }
    )
  }

  // Calcula scores
  const schemaScores = calculateSchemaScores(assessment.itemResponses)
  const domainScores = calculateDomainScores(schemaScores)
  const virtueProfiles = calculateVirtueProfile(schemaScores)

  // Persiste tudo numa transação
  await prisma.$transaction([
    // Remove scores anteriores (caso seja re-cálculo)
    prisma.schemaScore.deleteMany({ where: { assessmentId: id } }),
    prisma.domainScore.deleteMany({ where: { assessmentId: id } }),
    prisma.virtueProfile.deleteMany({ where: { assessmentId: id } }),

    // Insere novos scores
    prisma.schemaScore.createMany({
      data: schemaScores.map((s) => ({ ...s, assessmentId: id })),
    }),
    prisma.domainScore.createMany({
      data: domainScores.map((d) => ({ ...d, assessmentId: id })),
    }),
    prisma.virtueProfile.createMany({
      data: virtueProfiles.map((v) => ({
        assessmentId: id,
        schemaName: v.schemaName,
        virtue: v.virtue,
        virtueType: v.virtueType,
      })),
    }),

    // Marca como COMPLETED
    prisma.assessment.update({
      where: { id },
      data: { status: 'COMPLETED' },
    }),
  ])

  return NextResponse.json({
    success: true,
    assessmentId: id,
    schemaScores,
    domainScores,
    virtueProfiles,
  })
}
