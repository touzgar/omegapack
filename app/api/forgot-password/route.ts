import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email requis" }, { status: 400 });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    // Always return success to prevent email enumeration
    if (!user) {
      console.log(`Password reset requested for non-existent email: ${normalizedEmail}`);
      return NextResponse.json({
        message: "Si cet email existe, un lien de réinitialisation a été envoyé"
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    try {
      // Try to save token to database
      await prisma.user.update({
        where: { email: normalizedEmail },
        data: {
          resetToken,
          resetTokenExpiry,
        },
      });
    } catch (dbError: unknown) {
      // If the fields don't exist in the database yet, log the error
      console.error("Database update error (migration may be needed):", dbError instanceof Error ? dbError.message : dbError);

      // For now, just log the reset link and return success
      const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

      console.log('=================================');
      console.log('⚠️  DATABASE NOT MIGRATED YET!');
      console.log('Run: npx prisma migrate dev');
      console.log('=================================');
      console.log('PASSWORD RESET LINK (for testing):');
      console.log(resetUrl);
      console.log('Email:', normalizedEmail);
      console.log('=================================');

      return NextResponse.json({
        message: "Si cet email existe, un lien de réinitialisation a été envoyé",
        dev_note: "Database migration needed. Check console for reset link."
      });
    }

    // Build reset URL
    const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

    console.log('=================================');
    console.log('PASSWORD RESET REQUESTED');
    console.log('Email:', normalizedEmail);
    console.log('Reset Link:', resetUrl);
    console.log('Expires:', resetTokenExpiry.toLocaleString());
    console.log('=================================');

    // Send password reset email
    const emailResult = await sendPasswordResetEmail(normalizedEmail, resetUrl);

    if (!emailResult.success) {
      console.warn('⚠️  Email not sent, but returning success to prevent email enumeration');
      console.log('📋 Copy this reset link manually:', resetUrl);
    }

    return NextResponse.json({
      message: "Si cet email existe, un lien de réinitialisation a été envoyé"
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    );
  }
}

