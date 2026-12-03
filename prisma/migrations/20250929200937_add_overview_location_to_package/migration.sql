/*
  Warnings:

  - Made the column `location` on table `Package` required. This step will fail if there are existing NULL values in that column.
  - Made the column `overview` on table `Package` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."Package" ALTER COLUMN "location" SET NOT NULL,
ALTER COLUMN "overview" SET NOT NULL;
