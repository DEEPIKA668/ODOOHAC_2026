import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "traveloop-demo",
      name: "Traveloop Demo",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "demo@traveloop.ai",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase() ?? "";
        const password = credentials?.password ?? "";
        if (email === "demo@traveloop.ai" && password === "traveloop2026") {
          return {
            id: "user_demo",
            name: "Alex Traveler",
            email: "demo@traveloop.ai",
          };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.sub = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  secret:
    process.env.NEXTAUTH_SECRET ??
    "traveloop-dev-secret-do-not-use-in-production",
};
