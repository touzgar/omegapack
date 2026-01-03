import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { logSecurityEvent, getIpAddress, getUserAgent } from "@/lib/security-logger";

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
    const sessions = await prisma.session.findMany({
      orderBy: { expires: "desc" },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json({ sessions });
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const guard = await ensureAdmin();
  if (guard) return guard;

  try {
    const body = await req.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    // Get session details before deleting
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // Delete the session
    await prisma.session.delete({
      where: { id: sessionId },
    });

    // Log the security event
    const adminSession = await getServerSession(authOptions);
    await logSecurityEvent({
      type: "SESSION_REVOKED",
      userId: session.userId,
      email: session.user.email || "unknown",
      description: `Session revoked by admin ${adminSession?.user?.email || "unknown"}`,
      ipAddress: getIpAddress(req),
      userAgent: getUserAgent(req),
      metadata: {
        sessionId,
        revokedBy: adminSession?.user?.email,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error revoking session:", error);
    return NextResponse.json({ error: "Failed to revoke session" }, { status: 500 });
  }
}

