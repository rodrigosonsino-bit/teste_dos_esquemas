import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updatePatientSchema = z.object({
  name: z.string().min(2).optional(),
  birthDate: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  maritalStatus: z.string().optional().nullable(),
  profession: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
})

async function getPatientOrFail(id: string, clinicId: string) {
  const patient = await prisma.patient.findFirst({
    where: { id, clinicId, deletedAt: null },
  })
  return patient
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  const patient = await prisma.patient.findFirst({
    where: { id, clinicId: session.user.clinicId, deletedAt: null },
    include: {
      therapist: { select: { id: true, name: true } },
      assessments: {
        orderBy: { date: 'desc' },
        select: {
          id: true, date: true, status: true, accessToken: true,
          schemaScores: true, domainScores: true,
        },
      },
    },
  })

  if (!patient) return NextResponse.json({ error: 'Paciente não encontrado' }, { status: 404 })
  const publicAppUrl = process.env.NEXTAUTH_URL || process.env.PUBLIC_APP_URL
  return NextResponse.json({
    ...patient,
    assessments: patient.assessments.map(assessment => ({
      ...assessment,
      shareUrl: publicAppUrl ? `${publicAppUrl.replace(/\/$/, '')}/responder/${assessment.accessToken}` : null,
      accessToken: undefined,
    })),
  })
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  const patient = await getPatientOrFail(id, session.user.clinicId)
  if (!patient) return NextResponse.json({ error: 'Paciente não encontrado' }, { status: 404 })

  const body = await req.json()
  const parsed = updatePatientSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const updated = await prisma.patient.update({
    where: { id },
    data: {
      ...parsed.data,
      birthDate: parsed.data.birthDate ? new Date(parsed.data.birthDate) : undefined,
    },
  })

  return NextResponse.json(updated)
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  const patient = await getPatientOrFail(id, session.user.clinicId)
  if (!patient) return NextResponse.json({ error: 'Paciente não encontrado' }, { status: 404 })

  // Soft delete
  await prisma.patient.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}
