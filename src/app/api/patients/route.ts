import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createPatientSchema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  birthDate: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  maritalStatus: z.string().optional().nullable(),
  profession: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  therapistId: z.string().optional(),
})

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const search = searchParams.get('search') ?? ''
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = parseInt(searchParams.get('limit') ?? '20')
  const skip = (page - 1) * limit

  const where = {
    clinicId: session.user.clinicId,
    deletedAt: null,
    ...(search
      ? { name: { contains: search, mode: 'insensitive' as const } }
      : {}),
  }

  const [patients, total] = await Promise.all([
    prisma.patient.findMany({
      where,
      include: {
        therapist: { select: { id: true, name: true } },
        assessments: {
          orderBy: { date: 'desc' },
          take: 1,
          select: { id: true, date: true, status: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.patient.count({ where }),
  ])

  return NextResponse.json({ patients, total, page, limit })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const body = await req.json()
  const parsed = createPatientSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { name, birthDate, gender, maritalStatus, profession, notes, therapistId } =
    parsed.data

  const patient = await prisma.patient.create({
    data: {
      name,
      birthDate: birthDate ? new Date(birthDate) : null,
      gender: gender ?? null,
      maritalStatus: maritalStatus ?? null,
      profession: profession ?? null,
      notes: notes ?? null,
      clinicId: session.user.clinicId,
      therapistId: therapistId ?? session.user.id,
    },
  })

  return NextResponse.json(patient, { status: 201 })
}
