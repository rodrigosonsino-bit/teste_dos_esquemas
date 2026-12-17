import { prisma } from '../src/lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Seeding database...')

  // Clínica de exemplo
  const clinic = await prisma.clinic.upsert({
    where: { id: 'clinic-demo' },
    update: {},
    create: {
      id: 'clinic-demo',
      name: 'Clínica Schema Therapy Demo',
    },
  })

  // Admin
  const adminPassword = await bcrypt.hash('142536', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'rodrigosonsino@gmail.com' },
    update: {},
    create: {
      email: 'rodrigosonsino@gmail.com',
      password: adminPassword,
      name: 'Rodrigo Sonsino',
      role: 'ADMIN',
      clinicId: clinic.id,
    },
  })

  // Terapeuta
  const terapeutaPassword = await bcrypt.hash('terapeuta123', 12)
  const terapeuta = await prisma.user.upsert({
    where: { email: 'terapeuta@schemaclinic.com' },
    update: {},
    create: {
      email: 'terapeuta@schemaclinic.com',
      password: terapeutaPassword,
      name: 'Dra. Ana Silva',
      role: 'TERAPEUTA',
      clinicId: clinic.id,
    },
  })

  // Paciente de exemplo
  await prisma.patient.upsert({
    where: { id: 'patient-demo' },
    update: {},
    create: {
      id: 'patient-demo',
      name: 'João da Silva (Demo)',
      birthDate: new Date('1985-03-15'),
      gender: 'Masculino',
      maritalStatus: 'Casado',
      profession: 'Engenheiro',
      clinicId: clinic.id,
      therapistId: terapeuta.id,
    },
  })

  console.log('✅ Seed concluído!')
  console.log('')
  console.log('Credenciais de acesso:')
  console.log('  Admin:     rodrigosonsino@gmail.com   / 142536')
  console.log('  Terapeuta: terapeuta@schemaclinic.com / terapeuta123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
