import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "ADMIN") return NextResponse.json({ error: "Interdit" }, { status: 403 });
  return null;
}

export async function GET() {
  const guard = await ensureAdmin();
  if (guard) return guard;

  try {
    const events = await prisma.securityLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 100, // Limit to last 100 events
    });

    // Transform to match frontend format
    const formattedEvents = events.map(event => ({
      id: event.id,
      type: event.type,
      userId: event.userId,
      email: event.email,
      description: event.description,
      ipAddress: event.ipAddress,
      timestamp: event.createdAt.toISOString(),
    }));

    return NextResponse.json({ events: formattedEvents });
  } catch (error) {
    console.error("Error fetching security events:", error);
    return NextResponse.json({ error: "Failed to fetch security events" }, { status: 500 });
  }
}

