import NextAuth, { type DefaultSession } from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
    } & DefaultSession["user"]
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      credentials: {},
      authorize() {
        return {
          id: "guest",
          name: "Guest",
          email: "guest@daily-driver.local",
          image: null,
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/",
  },
  callbacks: {
    async signIn({ user }) {
      // Ensure user exists in DB for foreign key integrity
      // Dynamic import avoids edge runtime issues with pg adapter
      if (user.id && user.email) {
        try {
          const { db } = await import("@/shared/lib/db")
          const dbUser = await db.user.upsert({
            where: { email: user.email },
            update: { name: user.name ?? undefined },
            create: {
              id: user.id,
              email: user.email,
              name: user.name ?? "Guest",
            },
          })
          // Sync user.id with the actual DB id so the JWT callback
          // stores the correct value (handles existing users with different ids)
          user.id = dbUser.id
        } catch (e) {
          console.error("NextAuth signIn DB sync failed. User:", user.email, "Error:", e)
          // If DB upsert fails, still allow sign-in
          // The user will get FK errors on mutations instead
        }
      }
      return true
    },
    jwt({ token, user }) {
      if (user) token.sub = user.id
      return token
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub
      return session
    },
  },
  trustHost: true,
})

