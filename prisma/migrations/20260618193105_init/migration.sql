-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'SUPERVISOR', 'TERAPEUTA');

-- CreateEnum
CREATE TYPE "AssessmentStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED');

-- CreateEnum
CREATE TYPE "VirtueType" AS ENUM ('DEFICITARIA', 'COMPENSATORIA', 'A_DESENVOLVER');

-- CreateTable
CREATE TABLE "Clinic" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Clinic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'TERAPEUTA',
    "clinicId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "birthDate" TIMESTAMP(3),
    "gender" TEXT,
    "maritalStatus" TEXT,
    "profession" TEXT,
    "notes" TEXT,
    "clinicId" TEXT NOT NULL,
    "therapistId" TEXT NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Patient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Assessment" (
    "id" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "AssessmentStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Assessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemResponse" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "itemNumber" INTEGER NOT NULL,
    "schemaName" TEXT NOT NULL,
    "value" INTEGER NOT NULL,

    CONSTRAINT "ItemResponse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchemaScore" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "schemaName" TEXT NOT NULL,
    "rawScore" INTEGER NOT NULL,
    "meanScore" DOUBLE PRECISION NOT NULL,
    "clinicalItems" INTEGER NOT NULL,
    "highIntensityItems" INTEGER NOT NULL,
    "classification" TEXT NOT NULL,

    CONSTRAINT "SchemaScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DomainScore" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "domainName" TEXT NOT NULL,
    "meanScore" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "DomainScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModeHypothesis" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "modeName" TEXT NOT NULL,
    "probability" DOUBLE PRECISION NOT NULL,
    "evidence" TEXT[],

    CONSTRAINT "ModeHypothesis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VirtueProfile" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "schemaName" TEXT NOT NULL,
    "virtue" TEXT NOT NULL,
    "virtueType" "VirtueType" NOT NULL,

    CONSTRAINT "VirtueProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CaseFormulation" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "centralConflict" TEXT,
    "frustratedNeeds" TEXT[],
    "defenses" TEXT[],
    "patterns" TEXT[],
    "summary" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaseFormulation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TherapeuticPlan" (
    "id" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "plan" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TherapeuticPlan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ItemResponse_assessmentId_itemNumber_key" ON "ItemResponse"("assessmentId", "itemNumber");

-- CreateIndex
CREATE UNIQUE INDEX "SchemaScore_assessmentId_schemaName_key" ON "SchemaScore"("assessmentId", "schemaName");

-- CreateIndex
CREATE UNIQUE INDEX "DomainScore_assessmentId_domainName_key" ON "DomainScore"("assessmentId", "domainName");

-- CreateIndex
CREATE UNIQUE INDEX "CaseFormulation_assessmentId_key" ON "CaseFormulation"("assessmentId");

-- CreateIndex
CREATE UNIQUE INDEX "TherapeuticPlan_assessmentId_key" ON "TherapeuticPlan"("assessmentId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_therapistId_fkey" FOREIGN KEY ("therapistId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemResponse" ADD CONSTRAINT "ItemResponse_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchemaScore" ADD CONSTRAINT "SchemaScore_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DomainScore" ADD CONSTRAINT "DomainScore_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModeHypothesis" ADD CONSTRAINT "ModeHypothesis_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VirtueProfile" ADD CONSTRAINT "VirtueProfile_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CaseFormulation" ADD CONSTRAINT "CaseFormulation_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TherapeuticPlan" ADD CONSTRAINT "TherapeuticPlan_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
