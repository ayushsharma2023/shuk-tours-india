import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const tours = await prisma.tour.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return Response.json(tours);
  } catch (error) {
    console.error("Failed to load tour destinations:", error);
    return Response.json(
      { error: "Unable to load tour destinations." },
      { status: 500 }
    );
  }
}