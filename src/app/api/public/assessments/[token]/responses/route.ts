import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { findPublicAssessment } from '@/lib/public-assessment'
import { prisma } from '@/lib/prisma'
import { ITEM_SCHEMA_MAP } from '@/lib/ysq-constants'

const responseSchema = z.object({
  itemNumber: z.number().int().min(1).max(90),
  value: z.number().int().min(1).max(6),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params
  const assessment = await findPublicAssessment(token)
  if (!assessment || assessment.status === 'COMPLETED') {
    return NextResponse.json({ error: 'Avaliação inválida ou já finalizada' }, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }

  const parsed = responseSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: 'Resposta inválida' }, { status: 400 })
  const { itemNumber, value } = parsed.data
  const schemaName = ITEM_SCHEMA_MAP[itemNumber]
  if (!schemaName) return NextResponse.json({ error: 'Item inválido' }, { status: 400 })

  const updated = await prisma.assessment.updateMany({
    where: { id: assessment.id, status: { not: 'COMPLETED' } },
    data: { status: 'IN_PROGRESS' },
  })
  if (updated.count === 0) return NextResponse.json({ error: 'Avaliação já finalizada' }, { status: 400 })

  await prisma.itemResponse.upsert({
    where: { assessmentId_itemNumber: { assessmentId: assessment.id, itemNumber } },
    update: { value },
    create: { assessmentId: assessment.id, itemNumber, schemaName, value },
  })

  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}
