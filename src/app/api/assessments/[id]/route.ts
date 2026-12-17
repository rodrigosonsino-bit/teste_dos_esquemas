import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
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
    include: {
      patient: { select: { id: true, name: true, therapistId: true } },
      itemResponses: { orderBy: { itemNumber: 'asc' } },
      schemaScores: { orderBy: { meanScore: 'desc' } },
      domainScores: true,
      virtueProfiles: true,
    },
  })

  if (!assessment) {
    return NextResponse.json({ error: 'Avaliação não encontrada' }, { status: 404 })
  }

  return NextResponse.json(assessment)
}
