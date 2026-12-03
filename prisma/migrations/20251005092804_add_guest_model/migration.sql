-- AlterTable
ALTER TABLE "public"."Booking" ADD COLUMN     "dob" DATE,
ADD COLUMN     "gender" VARCHAR(10);

-- CreateTable
CREATE TABLE "public"."Guest" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "bookingId" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "gender" VARCHAR(10) NOT NULL,
    "dob" DATE NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Guest_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Guest" ADD CONSTRAINT "Guest_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "public"."Booking"("id") ON DELETE CASCADE ON UPDATE CASCADE;
