import { NextResponse } from "next/server";
import { checkLowStockProducts } from "@/lib/notifications";

export async function GET() {
  try {
    await checkLowStockProducts();
    return NextResponse.json({ success: true, message: "Stock check completed" });
  } catch (error) {
    console.error("Error checking stock:", error);
    return NextResponse.json(
      { error: "Error checking stock" },
      { status: 500 }
    );
  }
}

