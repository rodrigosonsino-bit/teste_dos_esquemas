import { NextResponse } from 'next/server'
import { findPublicAssessment } from '@/lib/public-assessment'
import { prisma } from '@/lib/prisma'
import { calculateSchemaScores, calculateDomainScores, calculateVirtueProfile } from '@/lib/scoring'

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params
  const assessment = await findPublicAssessment(token)
  if (!assessment || assessment.status === 'COMPLETED') {
    return NextResponse.json({ error: 'Avaliação inválida ou já finalizada' }, { status: 400 })
  }

  if (assessment.itemResponses.length < 90) {
    const answered = new Set(assessment.itemResponses.map(response => response.itemNumber))
    const missingItems = Array.from({ length: 90 }, (_, index) => index + 1).filter(item => !answered.has(item))
    return NextResponse.json({ error: 'Questionário incompleto', missingItems }, { status: 422 })
  }

  const schemaScores = calculateSchemaScores(assessment.itemResponses)
  const domainScores = calculateDomainScores(schemaScores)
  const virtueProfiles = calculateVirtueProfile(schemaScores)

  const claimed = await prisma.assessment.updateMany({
    where: { id: assessment.id, accessToken: token, status: { not: 'COMPLETED' } },
    data: { status: 'COMPLETED' },
  })
  if (claimed.count === 0) return NextResponse.json({ error: 'Avaliação já finalizada' }, { status: 409 })

  await prisma.$transaction([
    prisma.schemaScore.deleteMany({ where: { assessmentId: assessment.id } }),
    prisma.domainScore.deleteMany({ where: { assessmentId: assessment.id } }),
    prisma.virtueProfile.deleteMany({ where: { assessmentId: assessment.id } }),
    prisma.schemaScore.createMany({ data: schemaScores.map(score => ({ ...score, assessmentId: assessment.id })) }),
    prisma.domainScore.createMany({ data: domainScores.map(score => ({ ...score, assessmentId: assessment.id })) }),
    prisma.virtueProfile.createMany({ data: virtueProfiles.map(profile => ({ ...profile, assessmentId: assessment.id })) }),
  ])

  return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } })
}
