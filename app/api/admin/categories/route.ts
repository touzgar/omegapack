import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

function slugify(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/--+/g, "-");
}

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "ADMIN") return NextResponse.json({ error: "Interdit" }, { status: 403 });
  return null;
}

export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const guard = await ensureAdmin();
  if (guard) return guard;

  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const description = body?.description as string | undefined;
    const status = body?.status as 'ACTIVE' | 'INACTIVE' | undefined;

    if (!name) return NextResponse.json({ error: "Nom requis" }, { status: 400 });

    // Create unique slug
    const baseSlug = slugify(name);
    let slug = baseSlug;
    let counter = 1;

    // Check if slug exists and make it unique
    while (await prisma.category.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description,
        status: status || 'ACTIVE',
      },
    });

    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
