import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ITEM_SCHEMA_MAP } from '@/lib/ysq-constants'
import { z } from 'zod'

const responseSchema = z.object({
  itemNumber: z.number().int().min(1).max(90),
  value: z.number().int().min(1).max(6),
})

export async function PATCH(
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
  })

  if (!assessment || assessment.status === 'COMPLETED') {
    return NextResponse.json({ error: 'Avaliação inválida ou já finalizada' }, { status: 400 })
  }

  const body = await req.json()
  const parsed = responseSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { itemNumber, value } = parsed.data
  const schemaName = ITEM_SCHEMA_MAP[itemNumber]

  if (!schemaName) {
    return NextResponse.json({ error: 'Item inválido' }, { status: 400 })
  }

  // Upsert da resposta (autosave idempotente)
  await prisma.itemResponse.upsert({
    where: { assessmentId_itemNumber: { assessmentId: id, itemNumber } },
    update: { value },
    create: { assessmentId: id, itemNumber, schemaName, value },
  })

  // Atualiza status para IN_PROGRESS se ainda PENDING
  if (assessment.status === 'PENDING') {
    await prisma.assessment.update({
      where: { id },
      data: { status: 'IN_PROGRESS' },
    })
  }

  return NextResponse.json({ ok: true })
}
