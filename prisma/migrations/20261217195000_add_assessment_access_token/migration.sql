CREATE EXTENSION IF NOT EXISTS pgcrypto;

ALTER TABLE "Assessment" ADD COLUMN "accessToken" TEXT;

UPDATE "Assessment"
SET "accessToken" = encode(gen_random_bytes(32), 'hex')
WHERE "accessToken" IS NULL;

ALTER TABLE "Assessment" ALTER COLUMN "accessToken" SET NOT NULL;
CREATE UNIQUE INDEX "Assessment_accessToken_key" ON "Assessment"("accessToken");
