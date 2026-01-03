import { prisma } from "@/lib/prisma";

type SecurityEventType = 
  | "LOGIN"
  | "LOGOUT"
  | "PASSWORD_CHANGE"
  | "ROLE_CHANGE"
  | "ACCOUNT_CREATED"
  | "FAILED_LOGIN"
  | "SESSION_REVOKED"
  | "EMAIL_VERIFIED";

interface LogSecurityEventParams {
  type: SecurityEventType;
  userId?: string | null;
  email: string;
  description: string;
  ipAddress: string;
  userAgent?: string | null;
  metadata?: Record<string, unknown> | null;
}

/**
 * Log a security event to the database
 */
export async function logSecurityEvent(params: LogSecurityEventParams) {
  try {
    await prisma.securityLog.create({
      data: {
        type: params.type,
        userId: params.userId || null,
        email: params.email,
        description: params.description,
        ipAddress: params.ipAddress,
        userAgent: params.userAgent || null,
        metadata: params.metadata ? JSON.stringify(params.metadata) : null,
      },
    });
  } catch (error) {
    console.error("Failed to log security event:", error);
    // Don't throw - logging failures shouldn't break the app
  }
}

/**
 * Get IP address from request headers
 */
export function getIpAddress(req: Request): string {
  const headers = req.headers;
  
  // Check common headers for IP address
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  
  const realIp = headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  
  // Fallback
  return "unknown";
}

/**
 * Get user agent from request headers
 */
export function getUserAgent(req: Request): string {
  return req.headers.get("user-agent") || "unknown";
}

