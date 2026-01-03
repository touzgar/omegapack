import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { checkLowStockProducts } from "@/lib/notifications";

function slugify(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/--+/g, "-");
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: { select: { name: true } } },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "ADMIN") return NextResponse.json({ error: "Interdit" }, { status: 403 });

  try {
    const { id } = await params;
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const description = body?.description as string | undefined;
    const price = Number(body?.price ?? 0);
    const stock = Number(body?.stock ?? 0);
    const sku = body?.sku as string | undefined;
    const categoryId = body?.categoryId as string | undefined;
    const status = body?.status as 'ACTIVE' | 'INACTIVE' | 'DRAFT' | undefined;
    const image = body?.image as string | undefined;

    if (!name || isNaN(price)) {
      return NextResponse.json({ error: "Champs invalides" }, { status: 400 });
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        slug: slugify(name + "-" + Date.now()),
        description,
        sku,
        price: new Prisma.Decimal(price),
        stock,
        categoryId,
        status: status || 'ACTIVE',
        image,
      },
    });

    // Check for low stock after updating product
    await checkLowStockProducts();

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

