// src/lib/prisma.ts

import { PrismaClient } from "@prisma/client";

// Global variable to hold a single Prisma Client instance
let prisma: PrismaClient;

// Ensure a single instance is used to prevent multiple connections in development
if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  // @ts-ignore
  if (!global.prisma) {
    // @ts-ignore
    global.prisma = new PrismaClient();
  }
  // @ts-ignore
  prisma = global.prisma;
}

export default prisma;
