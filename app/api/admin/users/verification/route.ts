import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id, verified } = await req.json();
  if (!id) return NextResponse.json({ error: "User ID required" }, { status: 400 });

  try {
    await prisma.user.update({
      where: { id },
      data: { emailVerified: verified ? new Date() : null }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update verification error:", error);
    return NextResponse.json({ error: "Failed to update verification" }, { status: 500 });
  }
}

