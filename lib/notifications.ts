import { prisma } from "@/lib/prisma";

type NotificationType = "LOW_STOCK" | "OUT_OF_STOCK" | "NEW_MESSAGE" | "NEW_ORDER" | "ORDER_STATUS_CHANGE";

interface CreateNotificationParams {
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
}

export async function createNotification(params: CreateNotificationParams) {
  try {
    const notification = await prisma.notification.create({
      data: {
        type: params.type,
        title: params.title,
        message: params.message,
        link: params.link || null,
      },
    });
    return notification;
  } catch (error) {
    console.error("Error creating notification:", error);
    return null;
  }
}

// Check for low stock products and create notifications
export async function checkLowStockProducts() {
  try {
    const lowStockProducts = await prisma.product.findMany({
      where: {
        stock: {
          lte: 5,
          gt: 0,
        },
        status: "ACTIVE",
      },
    });

    for (const product of lowStockProducts) {
      // Check if notification already exists for this product
      const existingNotification = await prisma.notification.findFirst({
        where: {
          type: "LOW_STOCK",
          message: {
            contains: product.name,
          },
          isRead: false,
        },
      });

      if (!existingNotification) {
        await createNotification({
          type: "LOW_STOCK",
          title: "Stock Faible",
          message: `Le produit "${product.name}" a un stock faible (${product.stock} unités restantes)`,
          link: `/admin/products`,
        });
      }
    }

    // Check for out of stock products
    const outOfStockProducts = await prisma.product.findMany({
      where: {
        stock: 0,
        status: "ACTIVE",
      },
    });

    for (const product of outOfStockProducts) {
      const existingNotification = await prisma.notification.findFirst({
        where: {
          type: "OUT_OF_STOCK",
          message: {
            contains: product.name,
          },
          isRead: false,
        },
      });

      if (!existingNotification) {
        await createNotification({
          type: "OUT_OF_STOCK",
          title: "Rupture de Stock",
          message: `Le produit "${product.name}" est en rupture de stock`,
          link: `/admin/products`,
        });
      }
    }
  } catch (error) {
    console.error("Error checking low stock products:", error);
  }
}

// Create notification for new message
export async function notifyNewMessage(contactName: string, subject: string) {
  return createNotification({
    type: "NEW_MESSAGE",
    title: "📧 Nouveau Message",
    message: `Nouveau message de ${contactName}: ${subject}`,
    link: "/admin/messages",
  });
}

// Create notification for new order
export async function notifyNewOrder(orderId: string, customerName: string, total: number) {
  return createNotification({
    type: "NEW_ORDER",
    title: "🛒 Nouvelle Commande",
    message: `Nouvelle commande de ${customerName} - Total: ${total.toFixed(2)} TND`,
    link: `/admin/orders`,
  });
}

// Create notification for order status change
export async function notifyOrderStatusChange(orderId: string, customerName: string, newStatus: string) {
  const statusLabels: Record<string, string> = {
    PENDING: "En attente",
    PAID: "Payée",
    SHIPPED: "Expédiée",
    CANCELLED: "Annulée",
  };

  return createNotification({
    type: "ORDER_STATUS_CHANGE",
    title: "📦 Statut de Commande Modifié",
    message: `Commande de ${customerName} - Nouveau statut: ${statusLabels[newStatus] || newStatus}`,
    link: `/admin/orders`,
  });
}
