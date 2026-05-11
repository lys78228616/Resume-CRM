-- AlterTable
ALTER TABLE "job_applications" ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
