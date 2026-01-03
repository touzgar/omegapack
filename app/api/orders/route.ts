import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notifyNewOrder, checkLowStockProducts } from "@/lib/notifications";


export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();

    const {
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      customerZip,
      notes,
      items,
      subtotal,
      paymentMethod,
      paymentProof,
    } = body;

    // Validate required fields
    if (
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !customerAddress ||
      !customerCity ||
      !customerZip ||
      !items ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create order with items
    const order = await prisma.order.create({
      data: {
        ...(session?.user ? { user: { connect: { id: (session.user as { id?: string }).id } } } : {}),
        status: "PENDING",
        subtotal: subtotal,
        paymentMethod: paymentMethod || "CASH_ON_DELIVERY",
        paymentProof: paymentProof || null,
        customerName,
        customerEmail,
        customerPhone,
        customerAddress,
        customerCity,
        customerZip,
        notes: notes || null,
        items: {
          create: items.map((item: { productId: string; quantity: number; unitPrice: number }) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Update product stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    // Create notification for new order
    await notifyNewOrder(order.id, customerName, Number(subtotal));

    // Check for low stock after order
    await checkLowStockProducts();

    return NextResponse.json({ orderId: order.id, order });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

