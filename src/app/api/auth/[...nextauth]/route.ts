import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import { findByEmail, verifyPassword, createUser, hashPassword } from "@/lib/userStore";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email:    { label: "Email",    type: "email"    },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = findByEmail(credentials.email);
        if (!user) return null;
        if (user.status === "suspended") return null;
        if (!verifyPassword(credentials.password, user.passwordHash)) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4F46E5&color=fff`,
          // custom fields carried through JWT
          plan: user.plan,
          role: user.role,
        };
      },
    }),

    // Google OAuth
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID || "mock_google_id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "mock_google_secret",
      async profile(profile) {
        let user = findByEmail(profile.email);
        if (!user) {
          user = createUser({
            name: profile.name,
            email: profile.email,
            passwordHash: hashPassword(Math.random().toString(36)),
            plan: "free",
            role: "user",
            status: "active",
            emailVerified: true,
          });
        }
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: profile.picture,
          plan: user.plan,
          role: user.role,
        };
      },
    }),

    // GitHub OAuth
    GithubProvider({
      clientId:     process.env.GITHUB_CLIENT_ID || "mock_github_id",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "mock_github_secret",
      async profile(profile) {
        let user = findByEmail(profile.email || `${profile.login}@github.com`);
        if (!user) {
          user = createUser({
            name: profile.name || profile.login,
            email: profile.email || `${profile.login}@github.com`,
            passwordHash: hashPassword(Math.random().toString(36)),
            plan: "free",
            role: "user",
            status: "active",
            emailVerified: true,
          });
        }
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: profile.avatar_url,
          plan: user.plan,
          role: user.role,
        };
      },
    }),
  ],

  pages: {
    signIn:  "/login",
    error:   "/login",
  },

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id   = (user as any).id;
        token.plan = (user as any).plan;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id   = token.id;
        (session.user as any).plan = token.plan;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_dev_only",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
