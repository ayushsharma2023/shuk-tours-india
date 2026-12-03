-- AlterTable
ALTER TABLE "public"."Booking" ADD COLUMN     "country" VARCHAR(100) NOT NULL DEFAULT 'Not specified',
ALTER COLUMN "phone" SET DATA TYPE VARCHAR(20);
