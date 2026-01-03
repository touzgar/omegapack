import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session.user as { role?: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Calculate date ranges
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  try {
    // Fetch all data in parallel
    const [
      allUsers,
      usersThisWeek,
      usersThisMonth,
      allOrders,
      ordersThisWeek,
      ordersThisMonth,
      allProducts,
      allCategories,
      recentOrders,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.user.count({ where: { createdAt: { gte: monthAgo } } }),
      prisma.order.findMany({ include: { items: true } }),
      prisma.order.findMany({ where: { createdAt: { gte: weekAgo } }, include: { items: true } }),
      prisma.order.findMany({ where: { createdAt: { gte: monthAgo } }, include: { items: true } }),
      prisma.product.findMany(),
      prisma.category.count(),
      prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { user: { select: { email: true } } },
      }),
    ]);

    // Calculate order statistics
    const orderStats = {
      total: allOrders.length,
      pending: allOrders.filter(o => o.status === 'PENDING').length,
      paid: allOrders.filter(o => o.status === 'PAID').length,
      shipped: allOrders.filter(o => o.status === 'SHIPPED').length,
      cancelled: allOrders.filter(o => o.status === 'CANCELLED').length,
    };

    // Calculate revenue statistics
    const totalRevenue = allOrders
      .filter(o => o.status === 'PAID' || o.status === 'SHIPPED')
      .reduce((sum, o) => sum + Number(o.subtotal), 0);
    
    const revenueThisWeek = ordersThisWeek
      .filter(o => o.status === 'PAID' || o.status === 'SHIPPED')
      .reduce((sum, o) => sum + Number(o.subtotal), 0);
    
    const revenueThisMonth = ordersThisMonth
      .filter(o => o.status === 'PAID' || o.status === 'SHIPPED')
      .reduce((sum, o) => sum + Number(o.subtotal), 0);

    const avgOrderValue = allOrders.length > 0
      ? allOrders.reduce((sum, o) => sum + Number(o.subtotal), 0) / allOrders.length
      : 0;

    // Calculate product statistics
    const productStats = {
      total: allProducts.length,
      inStock: allProducts.filter(p => p.stock > 0).length,
      lowStock: allProducts.filter(p => p.stock > 0 && p.stock <= 10).length,
      outOfStock: allProducts.filter(p => p.stock === 0).length,
    };

    // User statistics
    const userStats = {
      total: allUsers,
      newThisWeek: usersThisWeek,
      newThisMonth: usersThisMonth,
      activeUsers: allUsers, // For now, all users are considered active
    };

    const analyticsData = {
      users: userStats,
      orders: orderStats,
      revenue: {
        total: totalRevenue,
        thisWeek: revenueThisWeek,
        thisMonth: revenueThisMonth,
        avgOrderValue,
      },
      products: productStats,
      categories: {
        total: allCategories,
      },
      recentOrders: recentOrders.map(o => ({
        id: o.id,
        createdAt: o.createdAt.toISOString(),
        subtotal: o.subtotal.toString(),
        status: o.status,
        user: o.user,
      })),
      topProducts: [],
      salesByDay: [],
    };

    return NextResponse.json(analyticsData);
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}

