import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { Role } from "@prisma/client";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "ADMIN") return NextResponse.json({ error: "Interdit" }, { status: 403 });

  const { id, role } = await req.json();
  if (!id || !role) return NextResponse.json({ error: "Champs requis" }, { status: 400 });
  const newRole = role === 'ADMIN' ? Role.ADMIN : Role.USER;
  await prisma.user.update({ where: { id }, data: { role: newRole } });
  return NextResponse.json({ ok: true });
}
