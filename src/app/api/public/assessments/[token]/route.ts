import { NextResponse } from 'next/server'
import { findPublicAssessment } from '@/lib/public-assessment'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params
  const assessment = await findPublicAssessment(token)
  if (!assessment) {
    return NextResponse.json({ error: 'Link inválido ou avaliação indisponível' }, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  return NextResponse.json({
    patient: assessment.patient,
    status: assessment.status,
    itemResponses: assessment.itemResponses.map(response => ({ itemNumber: response.itemNumber, value: response.value })),
  }, { headers: { 'Cache-Control': 'no-store' } })
}
