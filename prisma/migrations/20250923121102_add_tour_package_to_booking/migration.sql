/*
  Warnings:

  - Added the required column `packageName` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tourName` to the `Booking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Booking" ADD COLUMN     "packageName" VARCHAR(255) NOT NULL,
ADD COLUMN     "tourId" INTEGER,
ADD COLUMN     "tourName" VARCHAR(255) NOT NULL;
