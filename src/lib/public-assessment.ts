import { prisma } from '@/lib/prisma'

export async function findPublicAssessment(token: string) {
  return prisma.assessment.findFirst({
    where: {
      accessToken: token,
      patient: { deletedAt: null },
    },
    include: {
      patient: { select: { name: true } },
      itemResponses: { orderBy: { itemNumber: 'asc' } },
    },
  })
}
