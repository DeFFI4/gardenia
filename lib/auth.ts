import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from './prisma';
import bcrypt from 'bcryptjs';

// Генерируем стабильный секрет для dev (минимум 32 символа)
const FALLBACK_SECRET = 'gardenia-dev-secret-key-2025-never-use-in-production-please-change-me-now';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  secret: process.env.NEXTAUTH_SECRET || FALLBACK_SECRET,
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/account',
    error: '/account',
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required');
        }
        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user || !user.password) {
            throw new Error('No user found with this email');
          }

          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!isValid) {
            throw new Error('Invalid password');
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            image: user.image,
          };
        } catch (error) {
          console.error('Auth error:', error);
          throw new Error(error instanceof Error ? error.message : 'Authentication failed');
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = (user as any).role || 'USER';
        token.picture = user.image;
        token.loyaltyPoints = (user as any).loyaltyPoints || 0;
        token.loyaltyTier = (user as any).loyaltyTier || 'bronze';
      } else if (token.id) {
        // Refresh user data on every session check
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
        });
        if (dbUser) {
          token.loyaltyPoints = dbUser.loyaltyPoints;
          token.loyaltyTier = dbUser.loyaltyTier;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email;
        session.user.name = token.name;
        session.user.role = token.role as string;
        session.user.image = token.picture as string;
        session.user.loyaltyPoints = (token.loyaltyPoints as number) || 0;
        session.user.loyaltyTier = (token.loyaltyTier as string) || 'bronze';
      }
      return session;
    },
  },
};
