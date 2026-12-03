/*
  Warnings:

  - The primary key for the `Tour` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Tour` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `tourId` on the `Package` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "public"."Package" DROP CONSTRAINT "Package_tourId_fkey";

-- AlterTable
ALTER TABLE "public"."Package" DROP COLUMN "tourId",
ADD COLUMN     "tourId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."Tour" DROP CONSTRAINT "Tour_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Tour_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "public"."Package" ADD CONSTRAINT "Package_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "public"."Tour"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
