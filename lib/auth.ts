import type { NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { logSecurityEvent } from "@/lib/security-logger";

// NextAuth v4-compatible configuration (used by app/api/auth/[...nextauth]/route.ts)
export const authOptions: NextAuthOptions = {
  // Cast adapter to avoid TS mismatch between @auth/* and next-auth v4 types
  adapter: PrismaAdapter(prisma) as ReturnType<typeof PrismaAdapter>,
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    signOut: "/signout"
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = (credentials?.email as string | undefined)?.toLowerCase();
        const password = credentials?.password as string | undefined;

        if (!email || !password) {
          // Log failed login - missing credentials
          await logSecurityEvent({
            type: "FAILED_LOGIN",
            userId: null,
            email: email || "unknown",
            description: "Failed login attempt - missing credentials",
            ipAddress: "unknown",
          });
          return null;
        }

        const user = await prisma.user.findUnique({ where: { email } });

        if (!user?.passwordHash) {
          // Log failed login - user not found
          await logSecurityEvent({
            type: "FAILED_LOGIN",
            userId: null,
            email,
            description: "Failed login attempt - user not found",
            ipAddress: "unknown",
          });
          return null;
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);

        if (!isValid) {
          // Log failed login - invalid password
          await logSecurityEvent({
            type: "FAILED_LOGIN",
            userId: user.id,
            email,
            description: "Failed login attempt - invalid password",
            ipAddress: "unknown",
          });
          return null;
        }

        // Log successful login
        await logSecurityEvent({
          type: "LOGIN",
          userId: user.id,
          email,
          description: "Successful login via credentials",
          ipAddress: "unknown",
        });

        return { id: user.id, name: user.name ?? undefined, email: user.email ?? undefined, image: user.image ?? undefined, role: user.role };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // Allow sign-in; we'll handle final destination on /post-login
      let role = (user as { role?: string })?.role as string | undefined;
      let isNewUser = false;

      if (!role && user?.email) {
        const dbUser = await prisma.user.findUnique({ where: { email: user.email.toLowerCase() } });
        role = dbUser?.role;

        // Check if this is a new user (for OAuth)
        if (!dbUser && account?.provider === "google") {
          isNewUser = true;
        }
      }

      // Log security event for OAuth logins
      if (account?.provider === "google" && user?.email) {
        await logSecurityEvent({
          type: isNewUser ? "ACCOUNT_CREATED" : "LOGIN",
          userId: user.id || null,
          email: user.email,
          description: isNewUser
            ? "New account created via Google OAuth"
            : "Successful login via Google OAuth",
          ipAddress: "unknown",
        });
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      // Persist role in the token
      if (user) {
        // user comes from OAuth or credentials on first sign in
        token.role = (user as { role?: string }).role ?? token.role ?? "USER";
        token.name = user.name;
        token.image = user.image;
      }

      // Handle session updates (when update() is called)
      if (trigger === "update" && session) {
        if (session.user?.name !== undefined) token.name = session.user.name;
        if (session.user?.image !== undefined) token.image = session.user.image;
      }

      if (!("role" in token) && token.sub) {
        const u = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { role: true, name: true, image: true }
        });
        token.role = u?.role ?? "USER";
        token.name = u?.name;
        token.image = u?.image;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string }).role = (token as { role?: string }).role ?? "USER";
        (session.user as { id?: string }).id = token.sub as string;
        session.user.name = token.name as string | null | undefined;
        session.user.image = token.image as string | null | undefined;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Allow only relative or same-origin redirects (avoid constructing new URL to prevent runtime errors)
      if (url?.startsWith("/")) return `${baseUrl}${url}`;
      if (url?.startsWith(baseUrl)) return url;
      // Default: go to landing page
      return baseUrl;
    },
  },
};

